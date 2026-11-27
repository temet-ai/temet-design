---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: GNOME Human Interface Guidelines 3.0: Windows
document: gnome-3-0
chapters:
  - Windows
source: https://aresluna.org/ui-style-guides/GNOME/GNOME%20Human%20Interface%20Guidelines%20(3.0)/3.0/index.html
pages: 8
read: in full
---

# Windows (GNOME HIG 3.0)

## What it covers
The kinds of window an application uses and how each behaves: the parts of windows and system interaction (titles, borders and commands, modality, focus, showing and hiding), primary windows, utility windows (instant and explicit apply, default buttons, property and preferences windows, toolboxes), alerts (text, buttons, spacing, information, error, confirmation, authentication), progress windows (with checklist windows), dialogs and assistants. The chapter page only lists seven sections, 3.1 to 3.7.

## Principles
- A window title carries only what helps the user tell this window from others.
- Use non-modal windows by default; modality only to prevent data loss or another serious problem.
- Alerts are an unwelcome intrusion; use them only where needed to avoid data loss or other serious problems.
- Show a window fast, at its final size; hide it the moment the user closes it.
- Prefer single windows per document (SDI); avoid MDI and CSDI.
- Prefer instant apply over OK and Apply.
- If an assistant is needed, first ask whether the operation can be simplified or automated instead.

## Rules and values
### Parts of Windows and System Interaction
#### 3.1.1. Titles
- Give every window a title, except alerts and toolboxes.
- A good title has information relevant to the user and tells this window from other open windows. Omit information that does not help the choice, such as the application's version number or vendor name.
- Figure 3-1: Example of a window title. Title formats are given under each window type.

#### 3.1.2. Borders and Window Commands
- Most windows have borders (except certain shaped windows and some torn-off windows). Do not draw your own window borders; give the window manager hints for the border type you want.
- Window commands differ by window type; each window type lists its own.
- Close: closes the window. Always draw it as a button on the window border when relevant to the window type.
- Maximize: the window uses all unused screen space.
- Minimize: the window is temporarily hidden; it still appears on the desktop window list.
- Roll-up/Unroll: shows only the title bar, as if rolled up.

#### 3.1.3. Modality
- Non-modal window: does not restrict interaction with other open windows. It gives maximum flexibility.
- Application modal window: while open, blocks interaction with other windows of the same application.
- System modal window: while open, blocks interaction with every window of every application, including the desktop.
- Use an application modal window only if allowing interaction with the rest of the application could cause data loss or another serious problem.
- Give a clear way to leave a modal window, such as a Cancel button in an alert.
- Do not use system modal windows.

#### 3.1.4. Focus
- Focus designates which window gets input; with a screen reader it may also designate the window the user wants information about. The focused window is the one the user is "working with".
- The application must work with all three focus mechanisms: click-to-focus (click in the window); point-to-focus, "sloppy focus" (move the pointer into the window); keyboard focus (a shortcut such as Alt+Tab).
- Point-to-focus restriction: utility windows shared by several document windows (such as the GIMP toolbox) cannot be context-sensitive and cannot start an action such as Save on the current document, because the pointer may cross another document window on the way and change the focus, so the wrong document could be saved.

#### 3.1.5. Showing and Hiding Windows
- Show a window as soon as possible, but make sure it is the correct size before displaying it. Resizing a visible window is disorienting and looks unpolished.
- If content takes a few seconds to compute or display, it is often better to show the window first and fill it in afterwards (a large text area), provided the window does not resize. This feels more responsive.
- Hide a window as soon as possible after it is closed. Unless an alert might be shown, hide a window at once when the user clicks the Close button in the border; the application can finish internal clean-up afterwards. Otherwise the system seems slow and the window manager may think the application is not responding and show an unnecessary alert.

### Primary Windows
- A primary window usually shows a view of the user's data (text document, image, calculations) or something more abstract (a game). One application instance may have several primary windows and several kinds.
- A primary window is always on the panel window list.
- Figure 3-2: A typical primary window (gedit). It normally has a border, a menubar and a statusbar, and may have one or more toolbars.

#### 3.2.1. Title
- In a document-based application the most important part of the title is the document's name; in other applications it is usually the application's name.
- Use "Filename" as the title of document-based applications. Do not use the full pathname; the file name alone is easier to tell apart in the window list.
- Example 3-1: AbiWord: "My Report.abw"; Evolution: "Inbox"; Music player: "U2 - Better Than the Real Thing".
- If the pathname matters (two documents with the same name from different folders in the same application), show the full pathname in the statusbar.
- Before a new document is first saved, the title is "Unsaved <document type>": Unsaved Drawing, Unsaved Spreadsheet, or the generic Unsaved Document.
- When a document has pending changes, put an asterisk (*) at the start of the title: *Unsaved Drawing, *AnnualReport.
- For non-document applications, use "Application Name" as the title. Example 3-2: Dictionary: "Dictionary"; Calculator: "Calculator".
- Do not put version numbers, company names or other information of no immediate use in the title: they use up space in limited places such as the window list. In a beta product, a version number can help bug reports, but remove it from stable releases; put version information in the About box.
- To include the application name in a primary window title, use "Document Name - Application Name", so the document name still shows in limited space such as the window list. Including the application name in the title of a document-based application is not recommended.
- Think of the panel window list: on a typical screen with few windows open, a window gets 20-30 characters of text and an icon. Choose the text that gives the quickest clue.

#### 3.2.2. Window Commands
- Close, Maximize/Restore, Minimize, Roll-up/Unroll.

#### 3.2.3. Relation between Documents and Windows
##### 3.2.3.1. Single Document Interface (SDI)
- SDI puts each document in its own primary window. Toolboxes and other utility windows may be shared between SDI documents, but closing them must not affect the document windows.
- Use SDI unless there is a compelling reason not to.
- Figure 3-3: A typical SDI application (Eye of GNOME).

##### 3.2.3.2. Multiple Document Interface (MDI)
- MDI shows two or more documents in one window in a paned, tabbed or similar presentation.
- Figure 3-4: A typical MDI application (gedit) with three open documents on tabbed pages.
- MDI has inherent usability problems; its use is discouraged. It is better to open each document in a new primary window with its own menubar, toolbars and statusbar, or allow several instances of the application to run at once. The window manager, following user preferences, then decides how to group and present documents.

##### 3.2.3.3. Controlled Single Document Interface (CSDI)
- In SDI, document windows are primary (closing all of them exits the application, utility windows included). In CSDI a utility window is primary: closing it closes all document windows and exits.
- CSDI is not recommended.
- It is sometimes used because document windows may be too small for menu bars (an image editor used on small web page elements). Better: let menu bars "collapse" into an overflow button, as toolbars do when the window shrinks below the toolbar width; this allows small windows and lets people work out where the menus went.
- If very small documents are the main use case, consider avoiding windows altogether: windows are not effective for large numbers of small items. Look for a fixed or automated layout for presenting the "documents", and consider whether the documents are mostly used in a higher-level grouping, which could become the document.

### Utility Windows
- Utility windows (palettes, toolboxes) normally have borders. They do not contain a menu bar, toolbar or statusbar.
- A utility window should not appear in the panel window list unless it is or may be the only window the application shows. Otherwise raise it above the application when the application window is selected from the window list.

#### 3.3.1. Instant apply windows
- In windows that change values or settings (property and preference windows), update the values immediately as the user makes changes ("instant apply"). Do not make the user press OK or Apply, unless: the change takes more than about one second to apply (an immediate change would make the system feel slow); or the changes must be applied together to avoid an unstable state (the hostname and proxy fields in a network properties window).
- If these conditions affect only a few controls, group those controls, each group with its own Apply button, and leave the rest instant apply.
- Do not validate or apply a text field's change until focus has moved to another control in the window or the window is closed. Validating after each keypress is usually annoying and unnecessary. Exception: a field that accepts a fixed number of characters (a hexadecimal colour code) is validated and applied as soon as that many characters are entered.
- When focus moves away from a control, do not signal an invalid entry with an alert or by undoing the user's change; both are especially disruptive for focus-follows-mouse users, whose focus leaves a control more often.

#### 3.3.2. Explicit apply windows
- If most controls cannot be instant apply, make the whole window "explicit apply". Its button box has these three buttons plus an optional Help:
  - Apply: applies all settings but does not close the window, in case the user changes their mind.
  - Cancel: resets all settings to those in force when the window opened. It must undo the effects of all Apply presses since the window opened, not only the latest.
  - OK: applies all settings and closes the window.
- Figure 3-5: Buttons in an explicit apply window.

#### 3.3.3. Default Buttons
- In a dialog or utility window the Return key can activate one button; GNOME marks it with a different border (the OK button in Figure 3-5).
- Choose the most likely action as default: a confirmation, or the action that applies changes in a utility window.
- Do not make a button the default if its action is irreversible, destructive or otherwise inconvenient. If no button is appropriate, set no default.
- It is not recommended that Close be the default in an instant apply window, because users may close it by accident before they have finished.

#### 3.3.4. Property Windows
- Property windows let the user view and change the characteristics of an object (document, file, drawing, application launcher). Figure 3-6.
- Title format: "Object Name Properties". Window commands: Close, Minimize, Roll-up/Unroll.
- Buttons: a Close button in the lower right corner; an optional Help in the lower left corner.

#### 3.3.5. Preferences Windows
- Preferences windows let the user change how an application looks or behaves. Figure 3-7.
- Title format: "Application Name Preferences". Window commands: Close, Minimize, Roll-up/Unroll.
- Buttons: a Close button in the lower right corner; an optional Help in the lower left corner.

##### 3.3.5.1. Customizing Fonts and Colors
- Example 3-3, recommended wording and layout to override theme elements:
  - (o) Use font from theme
  - (o) Use this font: [ Font selector ]
  - (o) Use colors from theme
  - (o) Use these colors: Background: [ color selector ]; Foreground: [ color selector ]
- The radio labels may be more specific where required ("Use monospace font from theme", "Use background color from theme").

#### 3.3.6. Toolboxes
- A toolbox gives access to a set of actions and toggles through small toolbar-like buttons. It can add a specialised group of tools to a toolbar that holds universal items such as Save and Open. One toolbox can be shared by several documents to save space. Figure 3-8.
- Title: toolboxes have no title. Window commands: Close, Roll-up/Unroll. Buttons: none.
- Resizing: make toolboxes resizable, but only in whole item widths (one item wide, two, three, never one and a half).
- Only put buttons in a toolbox that do not open another window.
- Toolboxes suit modal toggle buttons that change what the mouse does on the document (paintbrush, eraser, fill). Buttons that start an action when clicked (Save) belong in toolbars.
- Closing a toolbox must not close or change any primary window it belongs to.
- Do not put toolboxes in the system window list; keep them above all primary windows they belong to.
- If all associated primary windows are closed or minimized, hide the toolbox; show it again when one is opened or restored.
- Default width: two items wide; categorised toolboxes four items wide.

##### 3.3.6.1. Toolbox Categories
- Categories make a large toolbox manageable: picking a small icon from more than fifteen others is hard, and categories let users hide sets of tools not relevant now. Figure 3-9: A large toolbox broken into categories.
- Break toolboxes with more than sixteen items into categories. The best category size is four to ten items.
- Give each category a label (in title caps) and a collapsing arrow; clicking the label or the arrow toggles the category between collapsed and uncollapsed.

### Alerts
- An alert gives information about the state of the application or system, or asks for essential information on how to proceed. It is not directly requested by the user and usually holds a message or question, not editable controls. Alerts are an unwelcome intrusion: use them only to avoid potential data loss or other serious problems.
- An alert has a border similar to a dialog's and is object modal. It should not be in the panel window list unless it is or may be the only window the application shows (an appointment reminder shown after the calendar window closed); otherwise raise it above the application when the application window is chosen from the window list.
- Figure 3-10: An example of an alert.
- Title format: alert windows have no titles (a title would duplicate the primary text); this reduces visual noise so users respond faster.
- Resizing: not resizable; if the user needs to resize it the text is probably not concise enough.
- Window commands: none.
- Alerts must stay above their parent: they are not in the system window list, so make sure they stay above the parent window or users will lose the alert and find the application unresponsive. Modal windows must always stay above the windows they block.

#### 3.4.1. Alert Text
- An alert may have primary and secondary text. Primary summarises the situation; secondary gives additional information. Make both selectable so they can be copied into another window, such as an email. Figure 3-11: Primary and secondary text placement.
- Primary text: a one-sentence summary of the information or suggested action, with the essential details. Every alert has primary text, in a bold font slightly larger than the default. It uses "newspaper headline" punctuation: no terminating period, but it may end in a question mark. Pango markup: `<span weight="bold" size="larger">Primary Text</span>`.
- Secondary text: a more in-depth description of the problem and suggested action, including possible side effects, and information that helps an informed decision. Users should usually need only the primary text, and read the secondary text if unsure. It is optional; if used, place it one text line height below the primary text, in the default font size and weight.

#### 3.4.2. Alert Buttons
- Every alert has an affirmative button that dismisses it and performs the action suggested in the primary text.
- Provide a Cancel button for every alert shown in response to a user action, such as Quit.
- If the alert warns of a technical problem or other situation that could lose data, provide a Help button explaining the situation and the user's options.
- Alternate buttons may offer another solution, fix potential problems or launch related dialogs or programs.
- Figure 3-12: Button ordering and placement for alerts.
- Button phrasing: write labels as imperative verbs (Save, Print); users select with less hesitation. Find and Log In are better than Yes and OK.
- Affirmative button: lower right corner of the alert; accepts the proposed action or simply dismisses the alert when no action is suggested (an information alert).
- Cancel button: when the alert responds to a user action, immediately left of the affirmative button. It lets users stop the action in response to new information or after a mis-click. Clicking it reverts the application to its state before the user action.
- Help button: for alerts with potentially destructive options; lower left corner; opens a help window that explains the situation, what each button does and the side effects of each action.
- Alternate buttons: left of Cancel (or left of the affirmative button if Cancel is absent). Example: Quit without Saving in a save confirmation alert, next to Save and Cancel.

#### 3.4.3. Spacing and Positioning Inside Alerts
- Figure 3-13: Spacing inside an alert.
- The border around all edges of the alert and the space between icon and text is 12 pixels.
- Horizontal spacing between buttons is 6 pixels.
- One line break at the standard font size below both primary and secondary text (24 pixels in Glade).
- Align the top of the icon with the top of the primary text.
- Left-align message text for western locales.
- Layout recipe (GTK): a new GtkDialog with the needed buttons (and Help if appropriate); in its empty upper row a GtkHBox; GtkImage in the left column, GtkLabel in the right column holding Primary Text, two line breaks, then Secondary Text. Property tables:

| Table | Object | Property | Value |
|---|---|---|---|
| 3-1 | GtkDialog | Title | (none) |
| 3-1 | GtkDialog | Border Width | 6 |
| 3-1 | GtkDialog | Type | Top Level |
| 3-1 | GtkDialog | Resizable | No |
| 3-1 | GtkDialog | Has Seperator | No |
| 3-2 | GtkVBox | Spacing | 12 |
| 3-3 | GtkHBox | Spacing | 12 |
| 3-3 | GtkHBox | Border Width | 6 |
| 3-4 | GtkImage | Y Align | 0.00 |
| 3-4 | GtkImage | Icon Size | Dialog |
| 3-5 | GtkLabel | Use Markup | Yes |
| 3-5 | GtkLabel | Wrap Text | Yes |
| 3-5 | GtkLabel | Y Align | 0.00 |

#### 3.4.4. Information Alerts
- Use an information alert when the user must know the information before continuing or has asked for it. Show less important information by other means, such as a statusbar message. Figure 3-14.
- It uses the stock information icon; shows a selectable message and an OK button at the bottom right; Enter or Escape dismisses it.
- It may have a convenience button giving access to a related object (a Details button on an appointment reminder that opens the appointment's property window), placed left of the affirmative button.
- Window commands: Roll-up/Unroll, Minimize (if the alert has no parent window), Close.

#### 3.4.5. Error Alerts
- Show an error alert when a user-requested operation cannot be completed. Report errors from operations the user did not request by another means, unless the error could lose data or be serious (an error in a user-clicked mail check gets an alert; an error in an automatic periodic check reports in a statusbar message). Figure 3-15.
- It uses the stock error icon; shows a selectable message and an OK button at the bottom right; Enter may dismiss it.
- It may have a convenience button for immediate handling (a Format... button on "This disk is not formatted"), placed left of the affirmative button.
- Window commands: Roll-up/Unroll.

#### 3.4.6. Confirmation Alerts
- Show a confirmation alert when the user's command may destroy their data, create a security risk, or take more than 30 seconds of user effort to recover from if chosen by mistake. Figure 3-16.
- It uses the stock warning icon; shows a selectable message and a button labelled with a verb or verb phrase for the action to confirm, or OK if such a phrase would be longer than three words, at the bottom right.
- A Cancel button prevents the command, immediately left of the OK or equivalent button.
- It may have an alternate action or convenience button, left of Cancel.
- Window commands: Roll-up/Unroll.

##### 3.4.6.1. Save Confirmation Alerts
- They make sure users do not lose changes when closing applications, making closing less dangerous. Figure 3-17.
- Primary text: "Save changes to document Document Name before closing?" ("document" may be replaced by "image" or "diagram" when the document is not mainly text).
- Secondary text: "If you close without saving, changes from the last Time Period will be discarded" (gives context on how many changes may be unsaved).
- Buttons: Close without Saving, Cancel, Save.
- Show the alert immediately when needed. If the user confirms closing without saving, hide the alert and the document or application window immediately, before internal clean-up. If the user chooses to save, hide the alert immediately but keep the document window until saving is done, in case of an error; then hide it at once after a successful save.

#### 3.4.7. Authentication Alerts
- They ask for information needed to access protected resources (user name, password). They are routine and mostly unavoidable, so keep information entered in them as long as security allows. Figure 3-18.
- Use the stock authentication icon.
- Show a labelled field for each required item; suggested fields are Username then Password.
- If it is secure to keep the user name longer than the password, pre-fill the user name and focus the password field when the alert shows.
- Show a button labelled with a verb or verb phrase for the authentication action, or OK if none fits or it is longer than three words, at the bottom right.
- Do not enable OK (or equivalent) until all fields needing input have been filled. Not all fields need input (an empty password may be acceptable).
- Show a Cancel button that stops authentication and closes the alert, immediately left of OK or equivalent.
- Place alternative action or convenience buttons left of Cancel.
- Return in the last field activates the default button; Return in any other field moves focus to the next field.
- Window commands: Roll-up/Unroll.

### Progress Windows
- A progress window gives feedback during an operation that takes more than a few seconds. See Section 6.17 Progress Bars. Figure 3-19.
- A progress window always appears as an independent window in the window list. If progress makes a window temporarily unusable, do not put a modal dialog-like progress window in front of it; show progress inside the original window and make its other elements insensitive. This reduces visual clutter.
- Title: summarises the overall operation (Copying Files, Installing, Calling). Do not end progress window titles with an ellipsis.
- Resizing: resizable if it has non-static information the user may want to copy (the source URL in a download); otherwise not resizable.
- It is often better to use the progress bar in the primary window's statusbar than a progress window (see Section 7.4.2.1.1).
- Use primary and secondary text like an alert (Section 3.4.1).
- The progress bar text says how much work is done, specifically rather than as a unitless percentage: "13 of 19 images rotated", "12.1 of 30 MB downloaded", not "13% complete".
- If possible, include a time-left estimate in the progress bar text; mark it as an estimate with the word "about".
- Immediately beneath the progress bar, put italic text for the current sub-operation: a step ("Contacting control tower for permission to land") or the object being handled ("Rotating MonaLisa.png").
- If the operation is potentially hazardous (destructive, costly) or heavily uses a limited resource for more than ten seconds (network bandwidth, hard disk, CPU), consider a Pause toggle button to the right of Cancel. When paused, append " (Paused)" to the italic sub-operation text. This leaves time for important tasks or for second thoughts.
- Figure 3-20: A progress window for a file copy operation.

#### 3.5.1. Checklist Windows
- For a procedure made of user-performable actions, where it helps the user to get familiar with the actions, a checklist window may be used. Example 3-4: a personal firewall setup wizard installs the firewall package, adds entries to /etc/xinetd.conf, restarts the internet super-daemon and configures the web browser to use the firewall; showing the steps helps later changes. Figures 3-21 (Ready to Start), 3-22 (In Progress), 3-23 (Completed).
- If knowing the steps is not useful, use a regular progress window; most users find technical steps confusing.
- Unlike regular progress windows, checklist windows do not close automatically when done and require explicit user input before they start, because one purpose is to inform the user of the operation's contingent steps.
- The progress bar shows progress of the overall operation, not each step: estimate each step's time relative to the others and give each a fixed ratio of the bar.
- Do not use a checklist window for internal programmatic steps ("Connect to mail server", "Authenticate with mail server", "Download messages", "Disconnect"); use a regular progress window with those as sub-operation text.

### Dialogs
- A dialog is an exchange of information between user and application; use it to get extra information needed to carry out a command or task. It should not be in the panel window list; raise open dialogs above the application when the application window is chosen from the window list. Figure 3-24.
- Title: the name of the command that opened the dialog, without trailing ellipsis. Window commands: Minimize, Roll-up/Unroll.
- Buttons: follow the alert button guidelines (Section 3.4.2). A dialog may set a default button activated by Return (Section 3.3.3).

#### 3.6.1. Additional Buttons
- Extra buttons may sit in the main button area beside the affirmative button and Cancel, but more than one or two make the dialog look complicated. Keep labels concise.
- Buttons that apply to the whole dialog go in the main button area row at the bottom, left of Cancel.
- Buttons that apply to one or a few controls go next to those controls (a Browse... button at the trailing edge of the text field it fills in).

#### 3.6.2. Layout
- Arrange controls in reading direction (western: left to right, top to bottom). Put the main controls as close to the upper left corner as possible. Group controls and set the Tab traversal order the same way.
- When the dialog opens, give initial keyboard focus to the control the user is expected to use first.
- Show sensible default values in as many controls as possible, from system settings (hostname, IP address) or from what the user entered before (email address, network proxy).
- See Chapter 8 Visual Design for arranging controls; Section 6.16 Tabbed Notebooks for tabs in dialogs.

#### 3.6.3. Common Dialogs
- The gtk and GNOME libraries provide standard dialogs for opening and saving files, choosing fonts and colours, and printing. Always use them for those tasks.
- They may be adapted (preview Play and Stop buttons in the Open File dialog of an audio application) but not changed or reduced until unrecognisable.

### Assistants
- An assistant is a secondary window that guides the user through an operation in sequential steps, making complex operations less intimidating by limiting what is visible at once.
- Because there are few controls at a time, there is room for inline documentation; so do not include a Help button. If an operation cannot be made clear without Help, simplify it further.
- Downsides: afterwards it is hard to find where the settings are stored; people re-run the assistant and re-enter settings they do not want to change.
- Often simplifying, or better automating, the process is the better solution; consider that before using an assistant.
- Window commands: Close, Minimize/Unminimize, Roll-up/Unroll.

#### 3.7.1. Introductory Page
- The first page gives the big picture: the assistant's title in the window's title bar and in the assistant's title area, with an optional picture. Below, state the goal and, if not obvious, where the user finds the information the assistant will ask for.
- Title format: "Assistant Title". Buttons: Cancel, Forward. Figure 3-25.

#### 3.7.2. Content Pages
- Content pages hold the actual settings. Summarise the type of setting in the title area (for example Mail Server).
- Title format: "Assistant Title - (Current Page of Total Pages)". Buttons: Cancel, Back, Forward.

#### 3.7.3. Last Page
- Summarise the settings the assistant will change and how the user can change them later.
- Title format: "Finish Assistant Title". Buttons: Cancel, Back, Finish.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| g30-03-01 | Give every window a title except alerts and toolboxes. | adapt | Every page and dialog has a heading; alerts have none (see g30-03-48). | page-header, popover-dialog |
| g30-03-02 | A title holds only what tells this window from others; no version number or vendor name. | adopt | | page-header, writing |
| g30-03-03 | Do not draw your own window borders; give the window manager hints. | leave | outside the desktop-only scope: the operating system window manager draws the border; this guide draws page content only. | - |
| g30-03-04 | Window commands (Close, Maximize, Minimize, Roll-up) by window type; draw Close as a border button. | adapt | Only a Close button on dialogs and panels, in the header; maximize, minimize and roll-up belong to the window manager. | popover-dialog, button |
| g30-03-05 | Use non-modal windows by default for maximum flexibility. | adopt | | popover-dialog, interaction |
| g30-03-06 | Use an application modal window only to prevent data loss or another serious problem, and give a clear way to leave. | adopt | | popover-dialog, interaction |
| g30-03-07 | Do not use system modal windows. | adopt | | popover-dialog |
| g30-03-08 | Work with click-to-focus, point-to-focus and keyboard focus. | adapt | Click and keyboard focus only, with a visible focus ring token; point-to-focus is a window manager setting. | interaction, accessibility |
| g30-03-09 | A utility window shared by documents must not act on the current document under point-to-focus. | leave | outside the desktop-only scope: point-to-focus is a window manager focus mode. | - |
| g30-03-10 | Show a window as soon as possible but at its final size; do not resize after it appears. | adopt | Reserve the final size so content does not shift on load. | layout, interaction |
| g30-03-11 | Show slow content after the window; fill in without resizing. | adopt | | progress, layout |
| g30-03-12 | Hide a window immediately when the user closes it; clean up afterwards. | adopt | | popover-dialog, interaction |
| g30-03-13 | A primary window is always on the window list and has a border, menubar, statusbar and optional toolbars. | adapt | The app shell: top bar and menu, nav bar, content, a status line at the bottom; toolbars optional. | app-shell, top-bar |
| g30-03-14 | Use the filename (not the full pathname) as the title of a document application. | adopt | | page-header, writing |
| g30-03-15 | If the pathname matters, show the full path in the statusbar. | adapt | Show the full path in the status line or a tooltip on the title. | app-shell, tooltip |
| g30-03-16 | A new unsaved document is titled "Unsaved <document type>". | adapt | Apple says otherwise: reference/apple-desktop/2009-windows.md: untitled windows are named "untitled" with a number; use a plain name for a new document. | page-header, writing |
| g30-03-17 | A document with pending changes shows an asterisk at the start of the title. | adapt | Apple says otherwise: reference/apple-foundations/file-management.md: with autosave on show nothing; with autosave off show a dot near the name or append "Edited". Use a dot plus the word "Edited". | page-header, status-label |
| g30-03-18 | A non-document application's title is the application name. | adopt | | page-header |
| g30-03-19 | Do not put version numbers, company names or other useless information in the title; put version in About. | adopt | | page-header, writing |
| g30-03-20 | If the application name is included, use "Document Name - Application Name"; leaving it out is preferred. | adopt | | page-header |
| g30-03-21 | Plan titles so the first 20-30 characters identify the window. | adopt | | page-header, writing |
| g30-03-22 | Use SDI: one document per primary window unless there is a compelling reason. | adapt | One document per page; open each document in its own tab or window, no tabs inside tabs. | app-shell, tabs |
| g30-03-23 | Avoid MDI; open each document in a new window with its own menubar, toolbars and statusbar. | adapt | Apple says otherwise: reference/apple-desktop/2009-windows.md: tabbed documents in one window are accepted. Allow tabs for documents of one kind; do not nest. | app-shell, tabs |
| g30-03-24 | Do not use CSDI (utility window as the primary window). | adopt | | app-shell |
| g30-03-25 | Let menu bars collapse into an overflow button instead of using CSDI for small windows. | leave | outside the desktop-only scope: small windows and widths other than 1440. | - |
| g30-03-26 | For many small documents, avoid windows; use fixed or automated layout or a higher-level grouping. | adopt | Show them in a list or grid in the main view, not one window each. | data-table, layout |
| g30-03-27 | Utility windows have no menu bar, toolbar or statusbar and are not on the window list unless they are the only window. | adapt | A panel or dialog has a header and content, no menu bar or status line. | panel, popover-dialog |
| g30-03-28 | Use instant apply in property and preference windows: change values as the user edits. | adopt | | form, switch, checkbox-radio |
| g30-03-29 | Use OK or Apply only when a change takes more than about one second or must apply together. | adopt | | form, button |
| g30-03-30 | If only some controls need Apply, group them and give each group its own Apply button; the rest stay instant. | adopt | | form |
| g30-03-31 | Do not validate or apply a text field until focus leaves it or the window closes; validate fixed-length input (hex colour) at the last character. | adopt | | text-field, form |
| g30-03-32 | When focus leaves a field, do not flag an invalid entry with an alert or by undoing the change. | adopt | Show an inline message next to the field instead. | text-field, inline-message |
| g30-03-33 | An explicit apply window has Apply (keeps open), Cancel (undoes all Applies since opening) and OK (applies and closes), plus optional Help. | adopt | | form, button, popover-dialog |
| g30-03-34 | The default button is the most likely action; Return activates it. | adopt | | button, popover-dialog |
| g30-03-35 | Do not make an irreversible or destructive button the default; with no suitable button, set none. | adopt | Apple 2009 controls say the same. | button, popover-dialog |
| g30-03-36 | Do not make Close the default in an instant apply window. | adopt | | button, popover-dialog |
| g30-03-37 | Property window: title "Object Name Properties"; commands Close, Minimize, Roll-up/Unroll; Close button lower right, optional Help lower left. | adapt | Title "Object Name Properties"; one Close button at the bottom right; no Help button in the footer, help is a link in the body. | panel, popover-dialog |
| g30-03-38 | Preferences window: title "Application Name Preferences"; same commands and buttons as the property window. | adapt | Title "Application Name Preferences"; Apple says otherwise: reference/apple-desktop/2014-menus.md: Preferences opens from the app menu with Command-comma. Close button at the bottom right. | panel, popover-dialog, menu |
| g30-03-39 | Customising fonts and colours: radios "Use font from theme" / "Use this font:" and "Use colors from theme" / "Use these colors:" with background and foreground selectors. | adapt | Same wording and radio pair, using token swatches for colours. | form, checkbox-radio |
| g30-03-40 | Toolbox: no title, no buttons, resizable only in whole item widths. | leave | outside the desktop-only scope: floating toolbox windows are separate operating-system windows. | - |
| g30-03-41 | Only put buttons in a toolbox that do not open another window; use it for modal toggles that change the mouse's action, and keep actions in toolbars. | adopt | A tool palette holds mode toggles; actions stay in the top bar. | panel, button |
| g30-03-42 | Closing a toolbox must not change a primary window; keep it above its primary windows and out of the window list; hide it with them. | leave | outside the desktop-only scope: window stacking and the window list are window manager behaviour. | - |
| g30-03-43 | Toolbox default width: two items; four when categorised. | adapt | Two columns of 32 px tool buttons; four when grouped. | panel, button |
| g30-03-44 | Break toolboxes with more than sixteen items into categories of four to ten items. | adopt | | panel, button |
| g30-03-45 | Category labels in title caps with a collapsing arrow; clicking toggles collapsed. | leave | Dawid's rule: no chevrons for expand and collapse: clicking the category label opens or closes it, without an arrow. | - |
| g30-03-46 | Use alerts only when necessary to avoid data loss or other serious problems. | adopt | | messages, popover-dialog, inline-message |
| g30-03-47 | An alert is object modal, with a dialog-like border, not on the window list; raised above its parent. | adapt | A dialog layered over the page that blocks only its parent view; always above it. | popover-dialog |
| g30-03-48 | Alerts have no title. | adopt | The primary text is the heading. | popover-dialog |
| g30-03-49 | Alerts are not resizable; if they need to be, shorten the text. | adopt | | popover-dialog |
| g30-03-50 | Alerts have no window commands (except as listed per kind). | adapt | One Close control only where the kind allows it. | popover-dialog |
| g30-03-51 | Make alert primary and secondary text selectable. | adopt | | popover-dialog, text-styles |
| g30-03-52 | Primary text: one-sentence summary in bold slightly larger than the default, no terminating period (a question mark is allowed). | adopt | Use the heading-small text style; no period. | popover-dialog, text-styles, writing |
| g30-03-53 | Secondary text: optional detail, one line height below the primary, at default size and weight; covers side effects. | adopt | | popover-dialog, text-styles, writing |
| g30-03-54 | Every alert has an affirmative button that dismisses it and performs the suggested action. | adopt | | popover-dialog, button |
| g30-03-55 | Give alerts triggered by a user action a Cancel button. | adopt | | popover-dialog, button |
| g30-03-56 | Alerts for data loss or technical problems get a Help button. | adapt | A "Learn more" link in the secondary text. | popover-dialog, link |
| g30-03-57 | Alternate buttons offer another solution and sit left of Cancel (or the affirmative button). | adopt | | popover-dialog, button |
| g30-03-58 | Write button labels as imperative verbs (Save, Print, Find, Log In), not Yes or OK. | adopt | | button, writing |
| g30-03-59 | Affirmative button at the lower right; Cancel immediately left of it; Help at the lower left. | adopt | Apple 2014 agrees: action button rightmost, Cancel to its left. | popover-dialog, button |
| g30-03-60 | Alert border and icon-to-text gap are 12 px; space between buttons is 6 px. | adapt | Use the spacing tokens nearest 12 px and 6 px. | spacing, popover-dialog |
| g30-03-61 | One line break (24 px in Glade) below the primary and secondary text. | adapt | One body line height of spacing token below each block. | spacing, popover-dialog |
| g30-03-62 | Align the top of the icon with the top of the primary text; left-align the text for western locales. | adopt | | popover-dialog, layout |
| g30-03-63 | GtkDialog, GtkVBox, GtkHBox, GtkImage and GtkLabel property tables (border 6, spacing 12, y-align 0.00, not resizable, no title). | leave | outside the desktop-only scope: GTK widget properties are a programming interface; the values that matter (12 px spacing, no title, not resizable) are in g30-03-49, -48 and -60. | - |
| g30-03-64 | Information alert: stock information icon, selectable message, OK at bottom right, Enter or Escape dismisses; use only when the user must know before continuing or asked. | adapt | An info dialog with an icon, word and colour; keep Enter and Escape. | popover-dialog, status-label |
| g30-03-65 | Show less important information in a statusbar message instead of an alert. | adopt | | app-shell, inline-message |
| g30-03-66 | An information alert may carry a convenience button (Details) left of the affirmative button. | adopt | | popover-dialog, button |
| g30-03-67 | Error alert: for a user-requested operation that fails; stock error icon, selectable message, OK bottom right. | adapt | Error dialog with icon, word "Error" and colour. | popover-dialog, status-label |
| g30-03-68 | Report errors from operations the user did not request in the statusbar unless data loss or a serious problem. | adopt | | inline-message, app-shell |
| g30-03-69 | An error alert may carry a convenience button for immediate handling (Format...), left of the affirmative button. | adopt | | popover-dialog, button |
| g30-03-70 | Confirmation alert only when a command may destroy data, create a security risk, or take over 30 seconds to recover from. | adopt | | popover-dialog, interaction |
| g30-03-71 | Confirmation uses the stock warning icon; confirming button labelled with the verb (OK if longer than three words); Cancel immediately left; alternate or convenience button left of Cancel. | adapt | Warning icon plus the word; the confirm button names the action (Apple 2009 destructive button sits apart). | popover-dialog, button, status-label |
| g30-03-72 | Save confirmation: primary "Save changes to document Document Name before closing?"; secondary "If you close without saving, changes from the last Time Period will be discarded"; buttons Close without Saving, Cancel, Save. | adapt | Apple says otherwise: reference/apple-foundations/file-management.md: avoid making people save; autosave while editing. Use this alert only when autosave is off. | popover-dialog, writing |
| g30-03-73 | Replace "document" with "image" or "diagram" when the document is not text. | adopt | | writing |
| g30-03-74 | Show the save confirmation at once; hide the alert and window at once on Close without Saving; on Save hide the alert but keep the window until saved. | adopt | | popover-dialog, interaction |
| g30-03-75 | Authentication alert: authentication icon, labelled fields (Username, then Password), keep entered data as long as security allows. | adopt | | popover-dialog, form, text-field |
| g30-03-76 | Pre-fill the user name and focus the password field when safe. | adopt | | form, text-field |
| g30-03-77 | Authentication button labelled with the verb (OK if none or over three words); disabled until required fields are filled; Cancel immediately left. | adopt | | button, form |
| g30-03-78 | Return in the last field activates the default button; Return in another field moves focus to the next. | adopt | | form, interaction |
| g30-03-79 | Progress window: for operations over a few seconds; appears as an independent window; do not put a modal progress window over a window that is unusable, show progress in place. | adopt | Show progress in place in the blocked view with other controls disabled. | progress, popover-dialog |
| g30-03-80 | Progress window title summarises the overall operation (Copying Files), no ellipsis. | adopt | | progress, writing |
| g30-03-81 | Resizable only if it has non-static information to copy. | leave | outside the desktop-only scope: user-resizable windows are window manager behaviour. | - |
| g30-03-82 | Prefer the statusbar progress bar to a progress window. | adopt | | progress, app-shell |
| g30-03-83 | Progress windows use primary and secondary text like an alert. | adopt | | progress, text-styles |
| g30-03-84 | Progress bar text is specific ("13 of 19 images rotated", "12.1 of 30 MB downloaded"), not a unitless percentage. | adopt | | progress, writing |
| g30-03-85 | Include a time-left estimate marked with "about". | adopt | | progress, writing |
| g30-03-86 | Show italic text under the bar naming the current sub-operation. | adapt | Secondary text under the bar, no italics (style comes from the text styles). | progress, text-styles |
| g30-03-87 | For hazardous or resource-heavy operations over ten seconds, add a Pause toggle right of Cancel and append " (Paused)". | adopt | | progress, button |
| g30-03-88 | Checklist window for user-performable steps: does not close on completion, needs explicit input to begin, bar shows overall progress. | adopt | | progress, popover-dialog |
| g30-03-89 | Do not use a checklist window for internal programmatic steps; use sub-operation text instead. | adopt | | progress |
| g30-03-90 | Dialog: for extra information needed by a command; title is the command name without trailing ellipsis; not on the window list. | adopt | | popover-dialog, writing |
| g30-03-91 | Dialog window commands: Minimize, Roll-up/Unroll. | leave | outside the desktop-only scope: minimize and roll-up are window manager commands. | - |
| g30-03-92 | Dialog buttons follow the alert button rules; a dialog may set a default activated by Return. | adopt | | popover-dialog, button |
| g30-03-93 | Limit extra dialog buttons to one or two, with concise labels. | adopt | | popover-dialog, button |
| g30-03-94 | Dialog-wide buttons go in the bottom row left of Cancel. | adopt | | popover-dialog, button |
| g30-03-95 | Buttons for one or a few controls sit next to those controls (Browse... at the trailing edge of a text field). | adopt | | form, button, text-field |
| g30-03-96 | Arrange dialog controls in reading order, main controls near the upper left; Tab order follows. | adapt | Apple says otherwise: reference/apple-desktop/2009-layout.md and apple-foundations/layout.md: place controls by importance, top to bottom and leading to trailing. Same direction, ordered by importance. | form, layout |
| g30-03-97 | Give initial keyboard focus to the control used first. | adopt | | form, interaction, accessibility |
| g30-03-98 | Show sensible default values from system settings or earlier input. | adopt | | form |
| g30-03-99 | Use the standard dialogs (open, save, fonts, colours, print) for those tasks; adapt but keep recognisable. | adapt | Use the platform file and print dialogs; do not rebuild them in the page. | popover-dialog |
| g30-03-100 | Assistant: a secondary window in sequential steps for complex operations. | adopt | | popover-dialog, form |
| g30-03-101 | Do not give assistants a Help button; use inline documentation; simplify the operation instead. | adopt | | popover-dialog, writing |
| g30-03-102 | Before building an assistant, check whether the operation can be simplified or automated. | adopt | | principles, form |
| g30-03-103 | Assistant window commands: Close, Minimize/Unminimize, Roll-up/Unroll. | leave | outside the desktop-only scope: window manager commands. | - |
| g30-03-104 | Assistant first page: title in the title bar and title area, optional picture, the goal, and where the needed information is; buttons Cancel, Forward. | adopt | | popover-dialog, form |
| g30-03-105 | Content pages: title area names the setting type; window title "Assistant Title - (Current Page of Total Pages)"; buttons Cancel, Back, Forward. | adopt | | popover-dialog, form |
| g30-03-106 | Last page: summarise the changes and how to modify them later; title "Finish Assistant Title"; buttons Cancel, Back, Finish. | adopt | | popover-dialog, form |
