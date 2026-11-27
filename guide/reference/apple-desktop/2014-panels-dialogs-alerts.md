---
session_id:
  - 0324ba22-5562-49e1-9882-8a51a75e26ba
title: "OS X Human Interface Guidelines (2014): Panels, Dialogs and Alerts"
document: "OS X Human Interface Guidelines (2014)"
source: https://aresluna.org/ui-style-guides/Apple%20Mac/OS%20X%20Human%20Interface%20Guidelines%20%282014%29.pdf
pdf_pages: "145-174"
printed_pages: "145-174"
chapters: [Panels, Dialogs, Alerts]
read: in full
guide_pages: [panel, app-shell, popover-dialog, data-table, colour, top-bar, elevation, form, accessibility, writing, text-field, progress, motion, button, layout, spacing, tabs, nav-item, interaction, page-header, nav-bar, reading-page, messages, status-label]
---

# OS X Human Interface Guidelines (2014): Panels, Dialogs and Alerts

## Chapter structure

The last three chapters of Part IV "Windows". "Panels" covers standard and systemwide panels, then sections on
Inspectors, Translucent Panels and The About Window. "Dialogs" names the three modalities (document modal, app modal,
modeless) with a captioned screenshot each, then sections on sheets, accepting input, expanding dialogs, dismissing
dialogs, preferences windows, and the standard Open, Choose, Print and Page Setup, Find and Save dialogs, with element
lists for the minimal and expanded Save dialog. "Alerts" lists an alert's four parts against a Finder alert
screenshot, then gives rules for when to alert and how to word it. Rules are bold lead sentences with a reason and an
example from Apple apps (Preview, QuickTime Player, Safari, TextEdit, Mail, Calendar, Contacts, Finder); "Important"
boxes and notes carry exceptions. Printed page numbers equal PDF page numbers.

## Rules

### Panels

#### (introduction)

- A panel is an auxiliary window with controls and options that affect the active document or selection. An app-wide
  toolbar in its own window is a tool panel or tool palette.
- Modern OS X apps often show auxiliary information and tools in a section of the main window instead of a panel.
- App-specific panels float over the app's windows and disappear when the app is deactivated (Preview Inspector shows
  only while a Preview window is main or key). Systemwide panels (Fonts) float over all windows.
- In general, use a standard panel. Translucent (HUD) panels suit highly visual, immersive apps; users do not expect
  one unless it holds image adjustment tools or the app uses a dark UI.
- Consider a panel for important controls or information that directly affect the task (a modeless tools panel). Since
  panels take space, do not use one when a popover, a modeless dialog or a few toolbar controls would do.
- When a document becomes active, bring all the app's panels to the front, whichever document was active when the
  panel opened. When the app is inactive, hide its panels.
- Do not list panels in the Window menu as documents; commands to show or hide all panels may go there.
- Give a panel a title bar even without a title, so it can be dragged.
- Avoid an active minimize button in a panel; include close and zoom or, more commonly, only close.

#### Inspectors

- An inspector is a panel that shows, and may modify, the attributes of a selection. Modern apps often show inspector
  panes inside the main window (Keynote).
- An inspector updates dynamically with the current selection, and changes made in it affect the content at once. An
  Info window instead keeps showing the item selected when it opened; it is not a panel, is listed in the Window menu
  and does not hide when the app is inactive.
- Consider offering both: an inspector whose context follows the selection, and Info windows to compare several items.
  Users can open several of each at once.

#### Translucent Panels

- A translucent panel behaves like a standard one but suits visual or immersive apps (QuickTime Player inspector).
- Have a good reason: use one only if the app is media-oriented (movies, photos, slides); users work in a dark
  environment or immersion mode; adjustments are quick and the panel is dismissed quickly; or a standard panel would
  hide the content being adjusted.
- Combine standard and translucent panels if the app is visual only at times or in some modes.
- Do not change a panel's type when the app changes mode.
- As much as possible, use simple adjustment controls (sliders, steppers); avoid controls that need typing or
  selecting.
- Use colour sparingly; small amounts of high-contrast colour.
- Keep translucent panels and their contents small; never obscure the content being adjusted or compete with it.

#### The About Window

- An optional window with the app's version and copyright. Like a panel it is not in the Window menu; like a window it
  stays visible when the app is inactive.
- Make it modeless, so users can leave it open. It: has a title bar with no title; is movable; has close as its only
  active window control; shows the app icon; gives the full app name and version number (matching the Finder's);
  gives copyright, technical support contact and a brief description of the app.
- Buttons may open the website or a preaddressed email; most contact information belongs on the first help page.
- Branding (logos, slogans) belongs in the About window, not in document windows or dialogs.

### Dialogs

#### (introduction)

- A dialog elicits a response; many allow several responses at once (Print).
- Document modal: blocks only that document; users can switch documents and apps. These should be sheets.
- App modal: blocks the app, but users can switch apps (the Open dialog).
- Modeless: users change settings while still working in documents (Find window).
- An alert is document modal (a sheet) when it applies to one document, app modal when it applies to the app or to
  several windows.

#### Using Document-Modal Dialogs (Sheets)

- A sheet is a modal dialog attached to a document or window. Use one only when necessary, to avoid annoying users.
- Attached, it never leaves doubt about which window it applies to.
- It animates as if emerging from the toolbar (or title bar). Near a screen edge, a sheet wider than its window moves
  the window away from the edge and returns it on dismissal.
- Only one sheet per window at a time; if a response opens another, the first closes before the second opens.
- Good uses: a document-specific modal task (export, attach, print); a modal dialog in a single-window app without
  documents (accepting a licence); other window-specific dialogs dismissed before continuing.
- Show a sheet above active panels related to its document; if the user clicks another document, the inactive window
  and its sheet go behind open panels.
- Avoid sheets when several windows show parts of one document; use an app-modal dialog, so it is clear the change
  affects them all.
- Use a sheet when several documents appear in one window at different times (tabs); users dismiss the sheet before
  switching.
- Do not use a sheet if users must see or work in the window to answer it (copy information from it); use a modeless
  dialog.
- Do not use a sheet for a modeless operation whose effects users watch; use a panel.
- Do not use a sheet on a window without a title bar; sheets emerge from a definite edge.

#### Accepting and Applying User Input in a Dialog

- Dialogs are small and transient; users do not expect in-depth interaction.
- Make entry easy: show default values so users verify rather than type; put a selection or insertion point in the
  first field or list that accepts input; make static text selectable when it helps (error message, serial number,
  IP address).
- In general, changes in a dialog should appear to take effect immediately: validate input and decide when to apply.
- As much as possible, check for errors as users enter information, not when they dismiss the dialog (which needs an
  alert).
- Avoid validating after each keystroke; better to disallow invalid input (convert lowercase to uppercase).
- Perform automatically an operation that finishes and returns control within a couple of seconds; for a longer one,
  show an estimate of the time and let the user start it.
- Provide an Apply button when multiple settings affect the user's view of data, to preview without committing.
- Be cautious with Apply for long or hard-to-undo operations. Save dialogs and dialogs whose changes cannot be easily
  previewed have no Apply.
- Apply never means OK: it does not dismiss. OK accepts the previewed changes, Cancel rejects them; dismissing without
  OK discards all previewed changes.

#### Expanding Dialogs

- Use a disclosure button for additional choices related to a dialog's pop-up or pop-down menu; the dialog expands
  with more selections.
- Use a disclosure triangle to reveal details that elaborate on the dialog's primary information.
- When users resize a dialog with columns of data (Open), the columns grow and more appear; other elements keep their
  size, anchored left, centre or right.

#### Dismissing Dialogs

- All buttons at the bottom right dismiss the dialog. The action button, which confirms the dialog's main point, is
  rightmost; Cancel is to its left.
- Usually the rightmost button or Cancel is the default button. The default button has colour and responds to Return
  or Enter.
- Use a default button only if the most likely action is harmless; users press Return just to dismiss without reading.
- Do not use a default button if the most likely action is dangerous (loses data). With no default, Return and Enter
  do nothing. Consider a safe default (Cancel) or none.
- Do not use a default button if Return is used in the dialog's text fields.
- In general, include a Cancel button; it returns to the state before the dialog ("forget I mentioned it").
  Command-period and Esc map to Cancel.
- Cancel undoes applied changes; it never silently commits what Apply previewed.
- A third dismissing button goes left of Cancel. If it could lose data (Don't Save), place it at least 24 points from
  the safe buttons (Cancel, Save).
- A button that affects the dialog's own contents goes at the left end: aligned with the main dialog text if there is
  no Help button, or right of the Help button (Print: Help, then Show Details).

#### Preferences Windows

- A preferences window is a modeless dialog for rarely changed settings; users change them, close the window, and
  expect them in effect.
- Often a toolbar of pane switchers changes the content area between panes (Safari: bookmarks, appearance, RSS).
- Do not allow customizing a pane-switcher toolbar, and disable hiding it, so no settings are forgotten.
- Keep the selected look on the current pane's item (Safari: Tabs highlighted).
- Do not allow resizing, and no active minimize or zoom buttons.
- Title the window with the current pane's title; with a single pane, "App Name Preferences". Remember the last pane
  selected.
- Use the standard Preferences item in the app menu and Command-comma.

#### The Open Dialog

- A consistent way to find and open an item; it can be extended (TextEdit: encodings).
- Use Open to mean "open", not "act upon"; for choosing an item for a task, use a Choose dialog.
- The Open command must show the Open dialog; provide Command-O.
- Specify a reasonable default location: iCloud for the iCloud Open dialog (do not change); otherwise a predefined
  folder in the home folder. Remember the user's last folder.
- Consider a pop-up menu to filter file types; non-matching items show dimmed; include an All Applicable Files item,
  not necessarily the default.
- Include Open Recent with Open.
- Extend where useful: document preview, multiple selection when several documents can open at once.

#### The Choose Dialog

- Selects an item as the target of a task; an app can have several, one open at a time. It can be opened by various
  commands, can support multiple selection, supports preview, and can be resized.
- Recent Places does not record folders chosen in Choose dialogs.
- If not a sheet, title it for the task: "Choose", or "Choose Picture" for a Choose Picture command; the Choose button
  may be renamed more specifically.
- A file-type filter pop-up, dimmed non-matching items and an All Applicable Files item, as for Open.

#### The Print and Page Setup Dialogs

- Users expect most documents to be printable; OS X gives standard dialogs for a consistent experience.
- Print shows a minimal form; Show Details expands it. Options come from printing dialog extensions in the features
  pop-up menu (TextEdit: "Print header and footer", "Rewrap contents to fit page").
- Custom print panes: a menu name that does not conflict and describes the pane (the app's name); only features right
  for the app (reverse order belongs to the OS); clear interdependencies (double-sided disables transparencies); an
  "advanced options" title above advanced controls, separated from frequent ones; show the effect of choices (a
  thumbnail for a tone control); save print settings per document at least while it is open, and let users save
  custom settings.
- Provide Page Setup if users would set attributes per printer or paper size; save its settings with the document.

#### Find Windows

- A modeless dialog opened by Find, for specifying what to search; useful for searching several documents. If it fits,
  offer find in a scope bar attached to the window instead.

#### Save Dialogs

- Users expect to give a title and location on the first save, with the standard Save dialog. They should seldom see
  a Save dialog after that.
- Two states, minimal (collapsed) and expanded, toggled by a disclosure button.
- Minimal: Save As field (Command-Shift-G for a pathname, "/" separator); Where pop-up (volumes, sidebar folders, Recent
  Places: the five most recent folders); Save (default); Cancel (dismisses, returns to the previous state); the
  disclosure button; an optional accessory view (rarely needed).
- Expanded adds: Back and Forward; a source list mirroring the Finder sidebar; file-system navigation; a File Format
  pop-up; New Folder (an app-modal dialog to name it); a "Hide extension" checkbox.
- The close confirmation save dialog (closing a never-saved document) has the same states; its text explains why it
  appeared, and a Don't Save button lets users decline.
- Specify a reasonable default location and remember the user's choice.
- Let users choose to see the extension: "Hide extension" selected by default; the next new document matches the last
  choice, even after quitting; the name updates live.
- Show the default name "untitled", selected, so users can replace it; a visible extension is not selected.
- Custom elements go below the location elements: between Where and the buttons (minimal), between the browser and the
  buttons (expanded).
- Tab in the expanded dialog moves from Save As to the source list, the columns, and back.

### Alerts

#### (rules)

- An alert gives an important message about an error or warns of hazardous consequences. One about a single document
  or window is a sheet.
- Alerts interrupt and must be dismissed; avoid one unless absolutely necessary.
- Parts: the alert message (a short, simple summary); the informative text (a fuller description, consequences and
  ways to address it); buttons at the bottom, the rightmost being the action button that confirms the message, usually
  but not always the default; the app icon to the left of the text.
- Do not leave out the informative text; use it to reword and expand the message. Explain the situation and give a way
  to handle it.
- Avoid an alert that only informs and is not actionable; use another way, such as a status indicator (Mail's warning
  in the sidebar, clickable for detail).
- Avoid alerts for common, undoable actions even when they lose data (deleting messages, moving files to the Trash). An
  uncommon action that cannot be undone (Secure Empty Trash) deserves one.
- If a situation deserves an alert, do not use any other element for it.
- Use the Caution icon (badged with the app icon) rarely: only for possible inadvertent, unexpected destruction of
  data, never for tasks whose purpose is to overwrite or remove (Save, Empty Trash).
- Write a clear, succinct alert message: not "An error occurred". Be complete and specific without being verbose:
  name the error, the document or file, and why.
- When users may not know the action has consequences, the message may be a question ("Are you sure you want to clear
  history?"), but do not overuse it.
- Write informative text that gives consequences and a solution or alternative; remind users when the action cannot be
  undone. Best with a fix (Finder: use fewer characters, avoid punctuation).
- Use the user's vocabulary; no jargon or cryptic language.
- Make the default button's name match the action described; avoid OK. Use a focused name: Erase, Convert, Clear,
  Delete.

## What still holds

- Auxiliary tools and inspectors belong in a section of the main window; an inspector follows the selection and
  applies changes at once.
- Panels without a reason to float, and without minimize; keep them small and use colour sparingly.
- Dialogs are modal only when needed; one at a time; never one the user must answer while looking at the content it
  hides.
- Make entry easy: defaults filled in, focus in the first field, selectable static text, validation as people type
  but not on every keystroke, and invalid input prevented.
- Apply previews and never closes; Cancel discards everything previewed; Esc means Cancel.
- Button order: action rightmost, Cancel to its left, a destructive third button further left with a gap; a button
  that changes the dialog's contents at the left end.
- No default button when the likely action is dangerous or when Return is used in a text field.
- Settings: modeless, a fixed pane switcher with the current pane marked, title from the pane, last pane remembered,
  opened with Cmd or Ctrl comma.
- Alerts are rare and actionable, never for undoable everyday actions; a specific message, informative text with a
  fix, plain words, and a button named for its action, never OK.
- Not taken: translucent HUD panels (dark), floating and systemwide panels, sheets sliding from a title bar, the OS
  file dialogs and print extensions, the Caution icon and app icon in alerts, and title-style labels.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| 2014-panels-dialogs-alerts-01 | A panel holds controls and options for the active document or selection | adopt | The side pane shows the selected item | panel |
| 2014-panels-dialogs-alerts-02 | Prefer a section of the main window over a separate panel | adopt | Side pane is a region of the app shell (reference/patterns/panel.md panel-04) | panel, app-shell |
| 2014-panels-dialogs-alerts-03 | App panels float over the app's windows; systemwide panels over all windows | adapt | Nothing floats; the side pane is docked (panel-05) | panel |
| 2014-panels-dialogs-alerts-04 | Use a standard panel; translucent HUD panels only for immersive dark apps | leave | dark theme only; the side pane is a standard light surface (panel-31) | panel |
| 2014-panels-dialogs-alerts-05 | Use a panel only when a popover, modeless dialog or a few toolbar controls would not do | adopt | Panel usage "Not for" | panel, popover-dialog |
| 2014-panels-dialogs-alerts-06 | Bring panels forward when a document activates; hide them when the app is inactive | adapt | The pane shows and hides with its window (panel-29) | panel |
| 2014-panels-dialogs-alerts-07 | Panels are not listed as documents; show or hide commands are allowed | adapt | The side pane is a region with Show and Hide commands (panel-30) | app-shell |
| 2014-panels-dialogs-alerts-08 | A panel has a title bar so it can be dragged | adapt | Not draggable; the panel header names the item | panel |
| 2014-panels-dialogs-alerts-09 | No active minimize in a panel; close, rarely zoom | adopt | Close button at the header's right end (panel-17, panel-18) | panel |
| 2014-panels-dialogs-alerts-10 | An inspector shows and edits the attributes of a selection | adopt | Side pane shows details of the selected row | panel |
| 2014-panels-dialogs-alerts-11 | Inspector panes often sit inside the main window | adopt | panel-04 | panel, app-shell |
| 2014-panels-dialogs-alerts-12 | An inspector updates with the selection and changes apply at once | adopt | panel-02 | panel |
| 2014-panels-dialogs-alerts-13 | An Info window keeps the item it opened with | adapt | Fixed details live on the item's own page (panel-03) | panel |
| 2014-panels-dialogs-alerts-14 | Offer inspectors and Info windows to compare several items | adapt | Comparing several items is a table or a compare page, not several windows | data-table |
| 2014-panels-dialogs-alerts-15 | Translucent panels only for media, dark or immersive use, quick adjustments | leave | dark theme only; HUD panels | panel |
| 2014-panels-dialogs-alerts-16 | Combine standard and translucent panels by mode; never change a panel's type with the mode | adapt | One panel style in every mode (panel-31) | panel |
| 2014-panels-dialogs-alerts-17 | Simple adjustment controls in a panel; avoid typing and selecting | adopt | panel-26 | panel |
| 2014-panels-dialogs-alerts-18 | Colour sparingly in a panel | adopt | Colour only for status and the accent's uses (colour) | panel, colour |
| 2014-panels-dialogs-alerts-19 | Keep panels small; never cover or compete with the content | adopt | Fixed 360 px (--size-pane) beside the content (panel-11) | panel |
| 2014-panels-dialogs-alerts-20 | About window: modeless, untitled title bar, movable, close only, icon, full name and version, copyright, support, short description | adapt | About and version at the end of the help menu, opening a page or dialog with name, version, copyright and support link (top-bar-35) | top-bar |
| 2014-panels-dialogs-alerts-21 | About may have buttons to the website or email; contact details belong in help | adopt | Support link in the help menu and help pages | top-bar |
| 2014-panels-dialogs-alerts-22 | Branding only in About, never in document windows or dialogs | adopt | The mark sits in the top bar only; dialogs carry no logo | top-bar, popover-dialog |
| 2014-panels-dialogs-alerts-23 | A dialog elicits a response, often several at once | adopt | Dialog usage | popover-dialog |
| 2014-panels-dialogs-alerts-24 | Document-modal, app-modal and modeless dialogs | adapt | Modal dialogs block the app window with a scrim; modeless work goes in the side pane (popover-dialog-23) | popover-dialog, panel |
| 2014-panels-dialogs-alerts-25 | An alert about one document is attached to it; about the app, app modal | adapt | Alert dialog centred over the window; a problem in one item names that item | popover-dialog |
| 2014-panels-dialogs-alerts-26 | Use a sheet only when necessary, to avoid annoying users | adopt | Present modally only with a clear benefit (popover-dialog-17) | popover-dialog |
| 2014-panels-dialogs-alerts-27 | A sheet is attached to its window and emerges from the toolbar | adapt | Dialogs are centred in the window (popover-dialog-27); the scrim shows what is blocked | popover-dialog, elevation |
| 2014-panels-dialogs-alerts-28 | A sheet wider than its window moves the window from the screen edge | leave | outside the desktop-only scope; OS window placement | popover-dialog |
| 2014-panels-dialogs-alerts-29 | One sheet per window; the first closes before the second opens | adopt | One dialog at a time (popover-dialog-19) | popover-dialog |
| 2014-panels-dialogs-alerts-30 | Sheets suit document tasks (export, attach, print), licence acceptance, window-specific dialogs | adopt | Dialog usage examples | popover-dialog |
| 2014-panels-dialogs-alerts-31 | A sheet sits above related panels; it goes behind them when another document is clicked | leave | outside the desktop-only scope; OS window layering | popover-dialog |
| 2014-panels-dialogs-alerts-32 | No sheet when several windows show parts of one document; use an app-modal dialog | adopt | A change that affects several views says so in the dialog | popover-dialog |
| 2014-panels-dialogs-alerts-33 | A sheet is right for tabs showing different documents | adopt | A dialog belongs to the current item; switching closes or keeps it with that item | popover-dialog |
| 2014-panels-dialogs-alerts-34 | No sheet when users must see or copy from the window to answer; use a modeless dialog | adapt | Use the side pane or inline editing (popover-dialog-24) | panel |
| 2014-panels-dialogs-alerts-35 | No sheet for an operation whose effects users watch; use a panel | adopt | popover-dialog-23 | panel |
| 2014-panels-dialogs-alerts-36 | No sheet on a window without a title bar | leave | outside the desktop-only scope; sheets and title bars | popover-dialog |
| 2014-panels-dialogs-alerts-37 | Dialogs are small and transient | adopt | More than about four fields is a page (popover-dialog-16) | popover-dialog, form |
| 2014-panels-dialogs-alerts-38 | Show default values so users verify rather than type | adopt | Form best practice | form |
| 2014-panels-dialogs-alerts-39 | Focus the first field or list that accepts input | adopt | Dialog opens with focus in the first field | popover-dialog, accessibility |
| 2014-panels-dialogs-alerts-40 | Static text such as errors, serial numbers and addresses is selectable | adopt | `user-select` never disabled on data; IDs have a Copy button | writing, form |
| 2014-panels-dialogs-alerts-41 | Changes appear to take effect immediately | adopt | Settings save as they change | form |
| 2014-panels-dialogs-alerts-42 | Check errors as people enter information, not on dismiss | adopt | Validate on leaving a field (form) | form |
| 2014-panels-dialogs-alerts-43 | Do not validate after every keystroke; disallow invalid input instead | adopt | Fields constrain input (number fields, masks) | form, text-field |
| 2014-panels-dialogs-alerts-44 | Run quick operations (a couple of seconds) automatically; for longer ones show a time estimate and let the user start | adopt | Waiting shows progress (motion); long jobs start from a button | progress, motion |
| 2014-panels-dialogs-alerts-45 | An Apply button previews several settings that change the view | adopt | Filter popover with Apply (popover-dialog-05) | popover-dialog |
| 2014-panels-dialogs-alerts-46 | No Apply for long, hard-to-undo or unpreviewable changes, nor in save dialogs | adopt | Best practice row | popover-dialog |
| 2014-panels-dialogs-alerts-47 | Apply never closes the dialog; OK accepts, Cancel rejects; closing without OK discards previews | adapt | Apply previews; the action button (named for the action, not OK) keeps; Cancel and Escape discard | popover-dialog, button |
| 2014-panels-dialogs-alerts-48 | A disclosure button reveals more choices related to a pop-up menu | leave | Dawid's rule: no chevrons for expand and collapse; a labelled "More options" button opens the section | popover-dialog |
| 2014-panels-dialogs-alerts-49 | A disclosure triangle reveals details | leave | Dawid's rule: no chevrons for expand and collapse; the section opens by clicking its header (motion owns the expand pattern) | motion |
| 2014-panels-dialogs-alerts-50 | In a resizable dialog with columns, columns grow and more appear; other parts keep size and anchor | adapt | Dialogs are not resized (popover-dialog-25); tables in pages follow this rule | data-table, layout |
| 2014-panels-dialogs-alerts-51 | Buttons bottom right; the action button rightmost, Cancel to its left | adopt | Primary last (button); dialog footer right-aligned | button, popover-dialog |
| 2014-panels-dialogs-alerts-52 | The default button has colour and answers Return or Enter | adapt | The primary button is the accent fill; Enter submits the dialog's form | button, colour |
| 2014-panels-dialogs-alerts-53 | Default button only if the likely action is harmless | adopt | Best practice row | popover-dialog |
| 2014-panels-dialogs-alerts-54 | No default button when the likely action is dangerous; Return does nothing then; a safe default such as Cancel | adopt | Destructive alert: Enter does not confirm; focus starts on Cancel | popover-dialog, button |
| 2014-panels-dialogs-alerts-55 | No default button when Return is used in the dialog's text fields | adopt | A dialog with a multi-line field submits only by click or Cmd or Ctrl Enter | popover-dialog, text-field |
| 2014-panels-dialogs-alerts-56 | Include Cancel; it restores the state before the dialog | adopt | Every dialog has Cancel | popover-dialog |
| 2014-panels-dialogs-alerts-57 | Esc and Command-period map to Cancel | adapt | Escape closes as Cancel and focus returns to the trigger; Command-period is Mac-only | popover-dialog, accessibility |
| 2014-panels-dialogs-alerts-58 | Cancel undoes applied changes, never commits them silently | adopt | Behaviour, Closing | popover-dialog |
| 2014-panels-dialogs-alerts-59 | A third dismissing button sits left of Cancel; a data-losing one (Don't Save) at least 24 points from the safe buttons | adapt | The destructive third button sits at the footer's left end, or at least 24 px (--s5) from Cancel | popover-dialog, spacing |
| 2014-panels-dialogs-alerts-60 | A button that changes the dialog's contents sits at the left, aligned with the text or right of Help | adopt | Footer: content button left, Cancel and action right | popover-dialog |
| 2014-panels-dialogs-alerts-61 | Preferences window: modeless, for rarely changed settings that take effect on change | adopt | Settings page saves as it changes (reference/apple-foundations/settings.md) | form |
| 2014-panels-dialogs-alerts-62 | A pane-switcher toolbar changes the settings pane | adapt | Settings panes are tabs or nav items (settings-11) | tabs, nav-item |
| 2014-panels-dialogs-alerts-63 | Pane switcher is not customizable or hideable | adopt | settings-14 | tabs |
| 2014-panels-dialogs-alerts-64 | Keep the current pane's selected look | adopt | Selected tab state | tabs, interaction |
| 2014-panels-dialogs-alerts-65 | Preferences not resizable, no minimize or zoom | adapt | No window controls; the settings page fills the main area (settings-13) | app-shell |
| 2014-panels-dialogs-alerts-66 | Title the window by the current pane; one pane: "App Name Preferences"; remember the last pane | adapt | Page title is the pane's name; settings reopen at the last pane; the word is Settings (settings-15, settings-16) | page-header, tabs |
| 2014-panels-dialogs-alerts-67 | Open preferences from the standard item with Command-comma | adapt | Cmd or Ctrl plus comma and the account menu's Settings item | accessibility, top-bar |
| 2014-panels-dialogs-alerts-68 | Open means open, not act upon; use Choose for a task's target | adopt | Button labels name the real action ("Import calendar") | writing |
| 2014-panels-dialogs-alerts-69 | Open command shows the Open dialog, with Command-O | leave | outside the desktop-only scope; OS file dialog | form |
| 2014-panels-dialogs-alerts-70 | Reasonable default location; remember the user's last folder | adopt | Pickers remember the last place chosen | form |
| 2014-panels-dialogs-alerts-71 | File-type filter with dimmed non-matching items and an All Applicable Files item | leave | outside the desktop-only scope; OS file dialog | form |
| 2014-panels-dialogs-alerts-72 | Include Open Recent with Open | adopt | Recent items listed where items are opened | nav-bar |
| 2014-panels-dialogs-alerts-73 | Preview and multiple selection in Open where useful | adopt | Multi-select in pickers where the action takes several | data-table |
| 2014-panels-dialogs-alerts-74 | Choose dialog title names the task ("Choose Picture"); a specific Choose button | adapt | Picker dialog title and button named for the task, sentence case ("Choose picture") | popover-dialog, writing |
| 2014-panels-dialogs-alerts-75 | Print and Page Setup dialogs, print panes and their rules | leave | outside the desktop-only scope; OS print system (reference/apple-foundations/printing.md) | reading-page |
| 2014-panels-dialogs-alerts-76 | Separate advanced options under an "advanced options" title | adopt | Advanced settings in their own section after the common ones | form |
| 2014-panels-dialogs-alerts-77 | Show the effect of a choice (a thumbnail) | adopt | Settings that change looks show a preview | form |
| 2014-panels-dialogs-alerts-78 | Make interdependencies clear: an option that conflicts becomes unavailable | adopt | Dependent fields disable with a reason | form |
| 2014-panels-dialogs-alerts-79 | A Find window is modeless; prefer find in a scope bar attached to the window | adapt | Search in the page's filter row, never a floating window | data-table |
| 2014-panels-dialogs-alerts-80 | Users see a Save dialog once to name and place a document, seldom after | adopt | Auto save; naming at creation (reference/apple-foundations/file-management.md) | form |
| 2014-panels-dialogs-alerts-81 | Minimal and expanded Save dialog with its elements | leave | outside the desktop-only scope; OS save panel | form |
| 2014-panels-dialogs-alerts-82 | A close confirmation explains why it appeared and offers Don't Save | adopt | Discard alert over a dialog with unsaved work (popover-dialog-20) | popover-dialog |
| 2014-panels-dialogs-alerts-83 | Hide extension by default; remember the user's choice | leave | outside the desktop-only scope; OS file names | form |
| 2014-panels-dialogs-alerts-84 | Default name shown selected so it can be replaced | adopt | Name field prefilled and selected on open | form, text-field |
| 2014-panels-dialogs-alerts-85 | Custom elements below the location elements, above the buttons | adopt | Order: name, location, options, then buttons | form |
| 2014-panels-dialogs-alerts-86 | Tab moves name field, list, columns, back to the field | adopt | Tab order follows reading order (accessibility) | accessibility |
| 2014-panels-dialogs-alerts-87 | An alert warns of an error or hazard and must be dismissed; use only when absolutely necessary | adopt | Alert dialog usage | popover-dialog |
| 2014-panels-dialogs-alerts-88 | Alert parts: message, informative text, buttons with the action rightmost | adopt | Title, body, footer with primary last | popover-dialog |
| 2014-panels-dialogs-alerts-89 | App icon to the left of the alert text | leave | superseded by the current HIG: reference/patterns/popover-dialog.md; the alert has a title and body, no app icon | popover-dialog |
| 2014-panels-dialogs-alerts-90 | Never leave out the informative text | adapt | Body text when it adds value, saying what will be lost (popover-dialog-33) | popover-dialog |
| 2014-panels-dialogs-alerts-91 | No alert that only informs; use a status indicator instead | adopt | Informational news is a message or status label (popover-dialog-38) | messages, status-label |
| 2014-panels-dialogs-alerts-92 | No alert for common undoable actions; alert for uncommon irreversible ones | adopt | Delete with undo toast; confirm only what cannot be undone | messages, popover-dialog |
| 2014-panels-dialogs-alerts-93 | A situation worth an alert uses only an alert | adopt | Never a popover or tooltip for critical news (popover-dialog-13) | popover-dialog |
| 2014-panels-dialogs-alerts-94 | Caution icon only for unexpected destruction of data | adapt | A destructive alert's action button uses the danger style with its verb; status stays icon, word and colour | button, status-label |
| 2014-panels-dialogs-alerts-95 | A specific message: the error, the file, why; never "An error occurred" | adopt | Writing: errors say what happened and what to do | writing |
| 2014-panels-dialogs-alerts-96 | A message phrased as a question ("Are you sure…?") when consequences may be unknown | leave | superseded by the current HIG: reference/patterns/popover-dialog.md; never "Are you sure?" (popover-dialog-31) | writing |
| 2014-panels-dialogs-alerts-97 | Informative text gives consequences, a fix or an alternative, and says when it cannot be undone | adopt | Writing errors rule | writing, popover-dialog |
| 2014-panels-dialogs-alerts-98 | Use the user's vocabulary, no jargon | adopt | Writing page | writing |
| 2014-panels-dialogs-alerts-99 | Name the default button for its action (Erase, Convert, Clear, Delete); avoid OK | adopt | Verb and object labels (popover-dialog-37) | button, writing |
