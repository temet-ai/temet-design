---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: "The Windows Interface Guidelines for Software Design (1995): Chapter 8 Secondary Windows"
document: windows-1995
chapters:
  - "Chapter 8 Secondary Windows"
source: https://aresluna.org/ui-style-guides/Windows/The%20Windows%20Interface%20Guidelines%20for%20Software%20Design%20(1995).pdf
pages: PDF pages 201-240 (printed pages 179-215)
read: in full
---

# Chapter 8 Secondary Windows (Windows 1995)

## What it covers
The chapter covers the windows that support a primary window: their appearance, behaviour, placement and modality, then
property sheets and inspectors, dialog boxes (including the common Open, Save As, Find, Replace, Print, Page Setup, Font
and Color dialogs), palette windows, message boxes and pop-up windows. The real chapter title is "Secondary Windows". PDF
page 238 and 240 are blank and page 239 is the title page of Part III ("Design Specifications and Guidelines"); the chapter
text ends on PDF page 237.

## Principles
- Secondary windows gather or show supplemental information about objects in a primary window; they are concise and predefined, not full workspaces.
- Show a secondary window in the state the user last left it, so repeating a task is easy and the interface stable; use a fixed start only when the task needs a set sequence.
- Use modal windows sparingly, only when more information is needed to finish a command or further interaction must be blocked.
- Validate as near the point of entry as possible.
- Better than a message box is a design that avoids the situation; check first and disable the command.
- Use the system's common dialog interfaces where they fit, so users transfer their skills.

## Rules and values
### Characteristics of Secondary Windows
- Secondary windows share some traits with primary windows but differ in behaviour and use. They do not appear on the taskbar.
- They get or show supplemental information, often about the objects in a primary window.
- Chapter lists common uses: property sheets, dialog boxes, palette windows, message boxes.

### Appearance and Behavior
- A typical secondary window (Figure 8.1) has a title bar and frame. The user moves it by dragging the title bar.
- It has no Maximize or Minimize buttons, because sizing does not typically apply. A Close button can be included to dismiss it.
- The title text is a label that describes the purpose of the window; its content depends on the window's use. The title bar has no icons.
- Figure 8.1: a secondary window with title text, a What's This? button and a Close button.
- You can show status information in a secondary window, but avoid the status bar control used in primary windows.
- Like a primary window, it has a pop-up menu for window commands, reached the same ways.
- A secondary window can have a What's This? button in its title bar, for context-sensitive Help about its components.

### Interaction with Other Windows
- A secondary window opened by a command in a primary window depends on the primary window's state: when the primary is closed or minimized, its secondary windows close or hide. When the primary is reopened or restored, restore the secondary windows to their former positions and states.
- If the secondary window opens from an action outside the object's primary window (for example Properties on an icon in a folder or on the desktop), the property sheet is independent and appears as a peer of the primary windows, though not on the taskbar.
- Opening or switching to a secondary window activates or deactivates it like any other window. Mouse and pen activate it as a primary window. ALT+F6 switches between a secondary window and its primary window or other related peer secondary windows. A secondary window must be modeless for this switching.
- Activating a primary window brings all its dependent secondary windows to the top, in their same order. Activating a dependent secondary window brings its primary window and related peers to the top.
- A dependent secondary window is always above its primary window, layered with related peers. When activated it is above its peers. When a peer is activated, it is above its primary but behind the newly activated peer.
- You may make a secondary window always stay above its peers. Do this typically only for palette windows, and make it user configurable with an Always On Top property. If several windows have it, they are managed in their own Z order within their collection.
- Avoid having an Always On Top secondary window appear above another application's primary window or its dependent secondary windows when the user activates that application's window, unless the window can also apply to that application's windows.
- Use the operation's context to decide what the window shows. In property sheets, set the property values to represent the selection.
- In general show the window in the state the user last left it: an Open dialog keeps its current directory between openings; tabbed pages show the page the user last viewed. This makes repeating an operation easier and gives stability.
- If the task needs a particular sequence or state, such as a wizard, use a fixed or consistent presentation. Entering a database record may need the first entry field shown every time.

### Unfolding Secondary Windows
- Except palette windows, avoid making secondary windows resizable, because they hold concise, predefined information.
- You can use an unfold button to expand the window to reveal more options, as progressive disclosure. It is a command button whose label has two "greater than" characters (>>). Choosing it expands the window to its alternative fixed size. Optionally the button can refold it.

### Cascading Secondary Windows
- A command button can open another secondary window for more options.
- If the new window is independent in operation, close the one the user opened it from and show only the new one.
- If the new window gets information for a field in the original, keep the original displayed and put the dependent window on top, offset slightly right and below the original.
- With the second method limit it to one level, to avoid a cluttered chain of windows.

### Window Placement
- Consider the window's use, the display size and the reason for its appearance.
- In general show it where it last appeared. If the user has not set a location, put it where it is convenient to reach and fully visible. If neither applies, centre it horizontally within the primary window, just below the title bar, menu bar and any docked toolbars.

### Modeless vs. Modal
- A modeless secondary window lets the user work in either it or the primary window, just as with primary windows. It suits repeated actions, such as finding a word occurrence or formatting text properties.
- A modal secondary window requires the user to finish and close it before interacting outside it. It can be modal to its primary window or to the system; system modal means the user must answer before using any other window or application.
- Modal windows restrict the user's choice, so use them sparingly: when more information is needed to complete a command, or when further interaction must be stopped until a condition is met.
- Avoid system modal windows unless the application is a system level utility, and then only for severe situations such as an impending fatal system error or unrecoverable condition.

### Default Buttons
- In a secondary window you can assign ENTER to a command button, the default button. The system marks it with a bold outline.
- Make the default the most likely action, such as a confirmation or an action that applies the window's transactions. Avoid making a button default if its action is irreversible or destructive: in a find and replace window, Replace All is not the default.
- The default can change as the user works: moving focus to a non-default command button makes it the temporary default (it takes the default look, the former one loses it). Moving focus to a non-button control makes the original default the default again.
- When there is no suitable button, or a control needs ENTER (a new line in a multi-line text control), define no default. While such a control has focus there can be temporarily no default; restore it when focus leaves.
- Optionally double-click on a single selection control (an option button, a single selection list) can set the option and carry out the window's default button.

### Navigation in Secondary Windows
- Mouse and pen: click or tap the field or control. For buttons this also activates them: toggles a check box, runs a command button.
- Keyboard: TAB and SHIFT+TAB move to the next and previous control. Each control has a navigation order property. Order controls in reading order (in western countries left to right, top to bottom), with the primary control in the upper left, progressing through related groups in a logical sequence. Command buttons for the whole window's transactions are usually last.
- TAB access to every control is not required. For a static text label, make the associated control the destination, not the static text. Combo boxes, drop-down combo boxes and spin boxes count as single controls.
- Option buttons: TAB moves focus to the currently set choice of the group, not between options; arrow keys move between options. For a group of check boxes, give each its own TAB stop, because their settings are independent.
- Optionally arrow keys also move between controls where the interface does not need them, for example UP and DOWN ARROW between single-line text boxes or within a group of check boxes or command buttons. Always use arrow keys between option buttons and within list boxes.
- Access keys also navigate: ALT held with the alphanumeric key matching the underlined access character in the control's label.
- Unmodified alphanumeric keys also navigate when the focused control does not use them for input: on a check box, an alphanumeric key moves focus to the control with the matching access key. In a text box or list box the key is input, so the user needs ALT.
- An access key navigates and also acts like a click: pressing a command button's access key runs it. Choose unique access keys within a secondary window.
- Access keys can also move to a control and then return focus to the control the user came from, for example after a command button that changes a list box returns focus to the list box.
- OK and Cancel are typically not given access keys when they are the primary transaction buttons; ENTER and ESC reach them.
- ENTER always goes to the default command button, if any, and runs it. With no default, a control may use ENTER itself.

### Validation of Input
- Validate input for a field or control as close to the point of input as possible, ideally as it is entered. You can refuse the input, or alert the user with audio and visual feedback that the data is not suitable. You can also show a message box, especially if the user repeatedly enters invalid input.
- Reduce invalid input with controls that limit selection (check boxes, option buttons, drop-down lists) or by presetting the field with a reasonable default value.
- If validation at entry is not possible, validate when the user navigates away from the control. If that is not feasible, validate on committing the transaction or on closing the window. Then leave the window open and show a message; after the user dismisses it, set focus on the control with the inappropriate data.

### Property Sheets and Inspectors
- Properties can show in many ways: folder views showing file system properties, an icon's image and name, toolbars, status bars, even scroll bars. The most common is a secondary window called a property sheet.
- A property sheet is a modeless secondary window that shows the user-accessible properties of an object (viewable, not necessarily editable). Show it when the user chooses Properties.
- A property inspector differs: even a modeless property sheet is typically modal with respect to its object, and keeps showing the original object if the user selects another. An inspector always reflects the current selection.

### Property Sheet Interface
- The title bar text identifies the object: its name plus the word "Properties". If that is too wide, the system truncates the name and adds an ellipsis. If the object has no name use its type name. If the sheet is for several objects use the type name too. If types differ and no type name fits, use the word "Selection".
- When there are many properties, group them. Technique one is tabbed property pages, each set a page with a tab named for the set. Use tabbed pages for grouping peer-related property sets (Figure 8.2: a "Cell Properties" sheet with tabs Font, Alignment, Number, with OK and Cancel).
- You can give access to the properties of the object's immediate context or hierarchy in the same sheet (a paragraph for selected text, the row and column of a selected cell). Better than more tabs may be a drop-down list that switches between groups of tabbed pages (Figure 8.3: a "Text Properties" sheet with a View drop-down of Text, Paragraph, Tabs, Column). This also replaces multiple rows of tabs.
- Where possible make property values transferable. You can support special transfer completion commands to copy only an object's properties to another object, for example for text boxes or list box items.

### Property Sheet Commands
- Property sheets let users change values and then apply them. Include these buttons.

| Command | Action |
|---|---|
| OK | Applies all pending changes and closes the property sheet window. |
| Apply | Applies all pending changes but leaves the property sheet window open. |
| Cancel | Discards any pending changes and closes the property sheet window. Does not cancel or undo changes already applied. |

- Optionally support a Reset command that cancels pending changes without closing the window.
- Other command buttons are allowed, but their place matters: a button on a property page applies its action to that page; a button outside the page but inside the window applies to the whole window.
- Place OK, Cancel and Apply outside the pages, because users see pages as grouping or navigation. A change on one page is not applied when the user switches pages; if the user then changes the new page and chooses OK or Apply, both are applied, or with Cancel, both discarded.
- If the design needs page-by-page application, put OK, Cancel and Apply on each page, always in the same place. When the user switches pages, apply that page's changes, or ask in a message box whether to apply or discard.
- Include a sample to show a property change's effect on the object. Where possible include the affected part of the object (part of the selected text for a text property sheet); if not practical, use an illustration that represents the object's type.

### Closing a Property Sheet
- Closing a property sheet follows the same convention as closing the content view of an object. Avoid reading the Close button as Cancel.
- If changes are pending, ask with a message box whether to apply or discard (Figure 8.4: title "Object Name", warning symbol, "You have property changes that have not been applied. Do you want to apply these now?" with Yes, No, Cancel). With no unsaved changes, just close.
- Yes applies the properties and removes both the message box and the sheet. No discards the changes and closes both. Include a Cancel button in the message box to cancel the closing of the sheet.

### Property Inspectors
- A property inspector is a dynamic viewer that reflects the properties of the current selection. Build it as a toolbar or palette window, or preferably a toolbar the user can configure as docked or as a palette window (Figure 8.5: a "Text Properties" palette with font name, size and style controls).
- Apply an inspector's changes dynamically: change the value in the selected object as soon as the user changes the control.
- Inspectors and sheets are not exclusive; you can have both. An inspector may show the common properties, the sheet the complete set. You can have several inspectors, each tuned to certain object types.
- Optionally let the user switch between sheet and inspector behaviour, for example a control that "locks" the inspector to the current object instead of tracking the selection.

### Properties of a Multiple Selection
- When several objects are selected and properties requested, show the properties of all in one sheet or inspector, not several windows. Where values differ, show the matching controls in the mixed-value (indeterminate) appearance.
- Also support showing several property sheets when the user shows each object's sheet individually.
- If you need access to individual properties for a multiple selection, add a list box or drop-down list in the window to switch between the objects' properties.

### Properties of a Heterogeneous Selection
- When a multiple selection has different object types, show the intersection of their properties. If the container treats the objects as one type, show properties for that type only. Example: text plus an embedded circle treated as an element in the text stream shows only text properties.

### Properties of Grouped Items
- Do not treat a multiple selection as a grouped set. A group is a stronger relationship; the aggregate can itself be an object with its own properties and operations. For a group, show the properties of the group (composite object). The members' properties may or may not be included, as appropriate.

### Dialog Boxes
- A dialog box exchanges information between user and application; use one to get information needed to carry out a command or task.
- Dialogs usually appear after a menu item (including pop-up or cascading items) or a command button. Title the dialog with the name of the command. Do not include an ellipsis in the title even if the command name had one. Avoid including the command's menu title unless needed for a sensible title. Print on File gives the title Print, not Print... or File Print. An Object... command on Insert may be titled Insert Object.

### Dialog Box Commands
- Dialogs commonly include OK and Cancel. OK applies the values and closes the window. Cancel ignores the changes and closes the window, cancelling the operation. They work best for dialogs that set parameters for a command. Typically OK is the default button when the dialog opens.
- Other command buttons may be added or replace OK and Cancel. Label buttons to define their purpose clearly and as concisely as possible; long labels are hard to scan. Follow the command button conventions.

### Layout
- Orient controls in the reading direction: left to right, top to bottom in roman alphabet countries. Put the primary field as close to the upper left corner as possible. Same for controls inside a group.
- Put the major command buttons stacked along the upper right border of the dialog or lined up across the bottom. Put the most important button, typically the default, first in the set. If OK and Cancel are used, group them.
- Other arrangements are allowed for a compelling reason, such as natural mapping: North, South, East, West buttons in a compass layout. A command button that modifies or supports another control may be grouped with or next to that control. Avoid making such a button the default, because users expect the default in the conventional place.

### Common Dialog Box Interfaces
- The system provides prebuilt interfaces for common operations. Use them where appropriate for time saving and consistency. If you customize or build your own, keep to the basic functions and guidelines. A custom font properties sheet should look and work like the common Font dialog.

### Open Dialog Box
- The Open dialog browses the file system, including the network, and has controls to open a file. Use it to open files or browse for a file name, such as File Open or a Browse button. Always set the title to reflect the command that shows it (Figure 8.6: Look in, file list, Filename, Files of type, Open, Cancel).
- The system dialog handles long file names, drag and drop, and icon pop-up menus. It shows file name extensions for registered types only if the user chooses that view option.
- To open, the user selects a file in the list, or types a name in the File Name field and chooses Open. The user can also open the file's pop-up menu and choose Open. Double-click also opens. Cancel closes without opening.
- Opening a shortcut icon opens the target file; the primary window title shows the original file's name, not the shortcut's.
- The list shows files for the current directory path and the type filter in the Files Of Type drop-down. It includes shortcut icons in the directory that refer to matching file types.
- The Look In drop-down shows the current directory; its list shows the path hierarchy and lets the user go up. Tool buttons next to it give quick access to common functions. Pop-up menus are supported for the icons, the list view and other controls.
- Set the default directory from context: if the user opened the file directly from the file system or the Open dialog, use that location; if the application was opened directly, use what fits (a default directory for its data files).
- The user changes the path by choosing another item in Look In, choosing a container in the list, or typing a valid path in File Name and choosing Open. Cancel must not change the path. Always keep the latest path between openings. For multiple-file applications (MDI) use the last file opened, not the active child window. Keep the path separately for each instance of an application.
- Your application sets the default Files Of Type filter: the last file opened, the last type the user set, or always one type, as fits.
- The user changes the filter in the drop-down or by typing a filter in File Name and choosing Open. Filters can include extensions: typing *.txt and choosing Open lists only .TXT files. Typing an extension also changes the drop-down. If the application does not support that type, show the Files Of Type control in its mixed (indeterminate) appearance.
- List the file types your application supports in Files Of Type, with descriptions based on registered type names ("Text Documents"). You may add an "All Files" entry.
- Typed name rules when the user chooses Open:
  - No extension: the system tries the application's default extension or the current Files Of Type setting. My Document with default .DOC opens My Document.doc (extension not shown); with Text Documents (*.txt) it is My Document.txt. If that finds nothing, it tries a file in the list with the same name whatever the extension. If several match, the first is selected and a message box says multiple files match.
  - With an extension: it checks whether it matches the application's default type, other registered types, or any extension in the Files Of Type list. If not, it tries the application's default type or the current setting. WordPad opens "A Letter to Dr. Jones" if the file's type matches .DOC or the current setting, because "Jones" is not a registered type. If this fails it behaves as with no extension.
  - Double quotes at both ends: interpret the string exactly, without quotes and without adding an extension: "My Document" is My Document.
  - File not found: a message box says the file could not be found and advises checking the name and path. Your application may handle this itself.
  - Invalid characters in the name: a message box advises the user.
- The dialog only matches a name to a file. The application must check that the file format is valid and notify the user if not.

### Save As Dialog Box
- The Save As dialog saves a file with a name, location, type and format (Figure 8.7: Save in, file list, File name, Save as type, Save, Cancel). Applications that create multiple user files typically offer it. If the application keeps only private data files and updates them automatically, it may not suit.
- Show it when the user chooses Save As or a similar command such as Export File, and when the user chooses Save without having supplied or confirmed a file name. For other save tasks, set the title to reflect the command.
- It is like Open, except the Save As Type drop-down sets the default type of the saved file, and also filters the file list.
- The user chooses Save to save with the name in File Name. Preset the field to the file's current name. If unnamed, propose a name based on the registered type name, such as Text Document (2).
- The Save In drop-down shows the immediate container. If the file exists, always save to its original place: the current path is the path where the file was last saved. If never saved, use the application's default path or the user's choice.
- Cancel does not save the file or other settings; restore the path to its original setting.
- List the supported file types in Save As Type, and consider a format description in the type name. A type and a format differ (a bitmap file has one type in monochrome, 16, 256 or 24-bit colour formats). Convention: `Type Name [Format Description]`.
- Typed name handling is like Open: no extension uses the Save As Type setting or the application's default type; an extension is checked against the default and registered extensions, otherwise it is read as part of the name and the Save As Type extension is appended. Only the type (extension) is set; the application must write the right format.
- A name in double quotes is saved without an extension; a registered extension makes it that type. Invalid characters or a missing path give a message box unless the application handles it.
- Preserve the creation date of files the user opens and saves. If you save by writing a temporary file, deleting the original and renaming the temporary one, copy the creation date from the original, since file management may depend on the file's identity.
- Examples, with .TXT as the default or Save As Type setting:

| User types | System saves | Description |
|---|---|---|
| My File | My File.txt | Type from the Save As Type setting or the application's default type. |
| My File.txt | My File.txt | Type must match the default type or a registered type. |
| My File for Mr. Jones | My File for Mr. Jones.txt | ".Jones" is not a registered type or in the Save As Type list, so the type is appended from the setting or default. |
| My File for Mr. Jones.txt | My File for Mr. Jones.txt | Type must match a registered type or one in the Save As Type list. |
| "My File" | My File | Type will be unknown; saved exactly as between the quotes. |
| "My File.txt" | My File.txt | No type appended; saved exactly as between the quotes. |
| My File. | My File.txt (OCR: "My Filctxt", PDF page 223) | Type from the Save As Type list or the default type. |
| "My File." | My File. | Type will be unknown. |
| "My" File | File is not saved. | System or application shows a message box about the invalid file name. |

### Find and Replace Dialog Boxes
- Find and Replace dialogs search for a text string the user gives and optionally replace it with a second string (Figure 8.8).
- Find: "Find what" field, Search drop-down (All), check boxes "Match whole word only" and "Match case", buttons Find Next, Cancel, Replace...
- Replace: "Find what" and "Replace with" fields, "Match whole word only" and "Match case", buttons Find Next, Cancel, Replace, Replace All.

### Print Dialog Box
- The Print dialog selects what to print, the number of copies and collation, and a printer, with a command button for that printer's properties (Figure 8.9).
- Figure 8.9: Printer group (Name drop-down "Favorite Printer", Properties button, Status "Printing; 4 documents waiting", Type, Where, Comment), Print range (All, Pages from..to), Copies (Number of copies: 1), OK, Cancel.

### Print Setup Dialog Box
- It lists the available printers and has controls to choose a printer and set paper orientation, size, source and other printer properties. Do not include this dialog if you are creating or updating an application for Windows 95 or later.

### Page Setup Dialog Box
- The Page Setup dialog sets page elements and layout (Figure 8.10: a sample page, paper source "AutoSelect Tray", Margins (inches): Left 1.25", Right 1.25", Top 1", Bottom 1"; OK, Cancel, Printer).
- Page orientation here means the page, not the printer. The page's properties generally override the printer's, for that page or document only.
- The Printer button opens a supplemental dialog on the default printer (Figure 8.11: Name, Properties button, Status "Default printer; Ready", Type, Where, Comment, OK, Cancel). Like the Print dialog it shows current default printer settings and a button to the printer's property sheet.

### Font Dialog Box
- It lists the installed fonts and point sizes; your application can filter the list to the fonts that apply. Use it to show or set the font properties of a text selection (Figure 8.12: Font, Font style, Size lists with OK and Cancel; Effects Strikeout and Underline; Color; Sample "AaBbYyZz"; Script; a note "This is a TrueType font. This font will be used on your printer and your screen").

### Color Dialog Box
- It shows the available colours and lets users define custom colours, to choose colours for an object (Figure 8.13, unexpanded).
- The Basic Colors control shows a default set; the number is set by the installed display driver. The Custom Colors control lets the user define more with the other colour controls in the window.
- You may first show a smaller window with only Basic Colors and Custom Colors and let the user expand it for more (Figure 8.14: expanded, with Hue, Sat, Lum, Red, Green, Blue fields, a Color|Solid sample and Add to Custom Colors).

### Palette Windows
- Palette windows are modeless secondary windows that present a set of controls; toolbar controls shown as a window appear in a palette window. They are recognised by a shorter title bar that has only a Close button (Figure 8.15).
- Title text is the name of the command that shows the window or the name of the toolbar it represents. The system supplies default title bar size and font settings for palettes.
- A palette can be fixed size or, more typically, sizable. Two cues show it is sizable: the pointer changes to the size pointer, and a Size command is in the window's pop-up menu. Keep the size and position so the window can be restored when it, or its primary window, is closed.
- The title bar and borders open the window's pop-up menu. Its commands can include Close, Move, Size (if sizable), Always On Top, Properties (Figure 8.16).
- An Always On Top command or property in the window's property sheet lets the user keep the palette at the top of the Z order of its window set. Turning it off keeps the palette in its set but lets other windows of the set appear above it. This lets the user set preferred access.
- A Properties command on the palette's pop-up menu can edit window properties such as Always On Top, or customize the palette's content.

### Message Boxes
- A message box is a secondary window that shows a message about a situation or condition. Messages matter: generic or poorly written ones frustrate users, raise support costs and reflect on product quality.
- Better still, avoid situations that need a message: if there may be too little disk space, check before the operation and disable the command.

### Title Bar Text
- The title bar identifies the context in which the message appears, usually the object name. A message from editing a document shows the document name, optionally followed by the application name. From a non-document object, use the application name.
- This identifier matters in a multitasking environment where messages may not follow the current interaction, and because OLE can run different application code while editing an embedded object. The title bar tells the user the source of the message.
- Do not use descriptive title text such as "warning" or "caution"; the message symbol conveys the type. Never use the word "error" in the title text.

### Message Box Types
- Message boxes usually include a symbol for the kind of message. Most messages fit one of the categories in Table 8.1.

| Symbol | Message type | Description |
|---|---|---|
| Information (i) | Information | Gives information about the results of a command. Offers no choices; the user acknowledges it with OK. Example: "The compatibility test completed successfully. You can now make reliable disk backups." |
| Warning (!) | Warning | Alerts the user to a condition that needs the user's decision and input before going on, such as an impending action with potentially destructive, irreversible results. Can be a question, such as "Save changes to MyReport?". |
| Critical (stop sign) | Critical | Tells the user of a serious problem that needs intervention or correction before work can continue. Example: "A:\ is not accessible. The device is not ready." with Retry and Cancel. |

- The system also has a question mark message symbol, used in earlier versions for cautionary messages phrased as questions (Figure 8.17: inappropriate message symbol). It is no longer recommended: it does not clearly show a message type, a question can be any type, and users confuse it with Help. Do not use it; it is kept only for backward compatibility.
- You may use your own graphics or animation in message boxes, but limit this, and avoid new graphics that replace the standard symbols.
- A message box interrupts the task, so display it only when the application's window is active. If not, use the taskbar entry to alert the user, and show the box once the user activates the application.
- Show only one message box for a condition. A sequence of boxes confuses users.
- Message boxes can also give information or status without needing dismissal: a progress message box disappears when the process completes (Figure 8.18: container name, "Updating links...", a progress indicator, "70% Complete", Stop button). Start-up windows with product name and copyright can disappear automatically once the application has loaded. No message symbol is needed. Use this only for noncritical information, because some users cannot read it in the short time shown.

### Command Buttons in Message Boxes
- Message boxes typically hold only command buttons as the responses offered. Make the most frequent or least destructive option the default. Adding other control types increases complexity.
- If the message needs only acknowledgement, use an OK button and optionally a Help button.
- If the user must choose, give a button for each option. The clearest way is to word the message as a question with a button for each answer. Where possible phrase it for Yes or No answers with Yes and No buttons. If these are too ambiguous, label the buttons with specific actions such as "Save" and "Delete".
- You may add command buttons that correct the action that caused the message, for example one that switches the user to another application window to take corrective action. Make the result of such a button very clear.
- Where the user may also need to cancel the whole process, use a Cancel button (Figure 8.19: "Replace existing copy of 'My Favorite Document'?" with Yes, No, Cancel). Make its result very clear.
- Cancel implies restoring the state before the message to users. If you use Cancel to interrupt a process whose state cannot be restored, use Stop instead.

### Message Box Text
- Be clear, concise, and in the user's terms, usually without technical jargon or system-oriented information.
- State the problem, its probable cause if possible, and what the user can do, however obvious. Instead of "Insufficient disk space." write "'Sample Document' could not be saved, because the disk is full. Try saving to another disk or freeing up space on this disk."
- Consider offering the solution as an option. Instead of "One or more of your lines are too long. The text can only be a maximum of 60 characters wide." write: "One or more of your lines are too long. Text can be a maximum of 60 characters in Portrait mode or 90 characters wide in Landscape. Do you want to switch to Landscape mode now?" with Yes and No.
- Avoid needless technical terms and overly complex sentences: "picture" is understood, "picture metafile" is technical.
- Avoid phrasing that blames the user or implies user error: use "Cannot find filename" instead of "Filename error". Avoid the word "error" altogether.
- Be as specific as possible. Do not map more than two or three conditions to one message; give each reason a file cannot be opened its own message.
- Avoid default system-supplied messages such as MS-DOS extended error messages and Kernel INT 24 messages; supply your own.
- Be brief but complete, with only the needed background. Rule of thumb: two or three lines. For more, offer a button that opens a Help window.
- You may include a message identification number for support. Put it at the end of the message text, not in the title bar.

### Pop-Up Windows
- Use pop-up windows to show more information when an abbreviated form is the main presentation, for example the full path for a field or control that had to be abbreviated. They also give context-sensitive Help (Figure 8.20: a Help pop-up reading "Click this to set up options for this printer. The options available depend on the features of the printer.").
- Tooltips are another pop-up window, giving the names of toolbar controls. The writing tool is another.
- Pop-up windows usually appear when the user points at or clicks with button 1 (pen tap), or by an explicit command. If pointing is the trigger, show the window after a time-out. The standard tooltip controls handle time-outs; in your own implementation, use the current double-click speed setting as a measure for showing and removing the window.
- If clicking is the trigger, change the pointer to show that a pop-up exists and needs a click. From the keyboard, the Select key (SPACEBAR) opens and closes the window.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| w95-08-01 | A secondary window supports a primary window with supplemental information, often about its objects. | adopt | | popover-dialog |
| w95-08-02 | Secondary windows do not appear on the taskbar. | leave | outside the desktop-only scope: taskbar entries are operating-system plumbing. | - |
| w95-08-03 | A secondary window has a title bar and frame, is moved by its title bar, and has a Close button. | adapt | A dialog has a title row with a close button; moving it is left. | popover-dialog |
| w95-08-04 | A secondary window has no Maximize or Minimize buttons. | adopt | | popover-dialog |
| w95-08-05 | The secondary title text names the window's purpose, and its title bar has no icon. | adapt | The dialog title names the command; no icon in the title. | popover-dialog, writing |
| w95-08-06 | A secondary window may show status information, but not the primary window's status bar control. | adopt | A dialog may show a status line in its footer, not the page status bar. | popover-dialog |
| w95-08-07 | A secondary window has its own pop-up menu for window commands. | leave | outside the desktop-only scope: the window menu belongs to the operating system. | - |
| w95-08-08 | A secondary window can have a What's This? button in its title bar for context help. | adapt | A help link or help icon button at the title row's trailing end that opens help for the dialog. | popover-dialog, tooltip |
| w95-08-09 | Secondary windows depend on their primary window: they close or hide with it and are restored with it; an action outside the primary window gives an independent window. | adopt | Closing a page closes its dialogs and popovers. | popover-dialog |
| w95-08-10 | ALT+F6 switches between a modeless secondary window and its primary window. | leave | outside the desktop-only scope: window switching belongs to the operating system. | - |
| w95-08-11 | Activating a primary window raises its secondary windows in order, and activating a secondary raises its primary and peers; a secondary window stays above its primary and peers. | adapt | A dialog or popover sits above the page in the z-order; later ones above earlier ones. | elevation, popover-dialog |
| w95-08-12 | Always On Top is for palette windows only, user configurable, and must not cover other applications' windows. | leave | outside the desktop-only scope: always-on-top palettes across applications. | - |
| w95-08-13 | Use the operation's context to set what a secondary window shows, such as the values of the selection in a property sheet. | adopt | | popover-dialog, form |
| w95-08-14 | Show a secondary window in the state the user last left it (directory, last tab), except for wizards and fixed sequences. | adapt | Remember the last tab and folder; start a multi-step flow at step one with an empty first field. | popover-dialog, form, interaction |
| w95-08-15 | Avoid making secondary windows resizable, except palette windows. | adopt | Dialogs have a fixed width from the dialog token. | popover-dialog |
| w95-08-16 | An unfold button with ">>" expands a dialog to its alternative size and may refold it, as progressive disclosure. | leave | Dawid's rule: no chevrons for expand and collapse: a text button such as "More options" reveals the extra fields, and ">>" is a chevron. | - |
| w95-08-17 | A button that opens another secondary window closes the first if the new one is independent. | adopt | | popover-dialog |
| w95-08-18 | If the new window supplies a field value, keep the original and put the new window on top, offset right and below; limit to one level. | adapt | At most one dialog on top of another, centred, with the lower one dimmed; never a third level. | popover-dialog, elevation |
| w95-08-19 | Place a secondary window where it last appeared, else somewhere convenient and fully visible, else centred horizontally just below the title bar, menu bar and docked toolbars. | adapt | Dialogs centre horizontally in the page, a fixed offset below the top bar; popovers sit at their trigger. | popover-dialog, layout |
| w95-08-20 | A modeless window lets the user work in it or the primary window and suits repeated actions. | adopt | A side panel or non-modal popover for find and format. | popover-dialog, panel |
| w95-08-21 | A modal window requires the user to finish and close it first; it can be modal to its primary window or to the system. | adapt | Only page-modal dialogs; system modal is left. | popover-dialog |
| w95-08-22 | Use modal windows sparingly: for needed information or to stop interaction until a condition is met. | adopt | Matches Apple's modality guidance. | popover-dialog, messages |
| w95-08-23 | Avoid system modal windows except for severe errors from system utilities. | leave | outside the desktop-only scope: system-modal windows are operating-system behaviour. | - |
| w95-08-24 | ENTER activates the default button, marked with a bold outline. | adapt | The default button is the filled primary button; ENTER activates it. | button, popover-dialog |
| w95-08-25 | The default button is the most likely action, but never an irreversible or destructive one (Replace All). | adopt | Matches Apple: a destructive action is never the default. | button, popover-dialog, messages |
| w95-08-26 | The default button moves to a focused command button and returns when focus moves to a non-button control. | adopt | | button, interaction |
| w95-08-27 | Define no default when no button fits or a control needs ENTER (multi-line text), and restore it when focus leaves. | adopt | | button, text-field, form |
| w95-08-28 | Double-click on a single-selection control may set it and run the default button. | adopt | Double-click a list row to choose it and confirm. | data-table, popover-dialog |
| w95-08-29 | Mouse and pen navigation is by clicking a field; this also activates buttons. | adopt | | interaction |
| w95-08-30 | TAB and SHIFT+TAB move to the next and previous control, in reading order with the primary control at the upper left and the window's transaction buttons last. | adopt | Focus order follows reading order: leading to trailing, top to bottom (Apple's layout order). | form, interaction, accessibility |
| w95-08-31 | Not every control needs a TAB stop; a label's target control gets focus, not the static text; combo, drop-down combo and spin boxes are single stops. | adopt | | form, accessibility |
| w95-08-32 | Option buttons are one TAB stop for the group and use arrow keys inside; each check box is its own TAB stop. | adopt | | checkbox-radio, accessibility |
| w95-08-33 | Optionally use UP and DOWN ARROW to move between single-line text boxes or within a check box or button group; always use arrows within option groups and list boxes. | adapt | Arrow keys only within radio groups, lists, tabs and menus; TAB moves between fields. | interaction, accessibility |
| w95-08-34 | Access keys (ALT plus underlined letter) navigate to a control and act like a click; keep them unique in a window. | adapt | Underlined access keys are not drawn; shortcuts and focus order replace them. | interaction, accessibility |
| w95-08-35 | Unmodified letter keys navigate when the focused control does not take text input. | leave | Apple says otherwise: reference/apple-foundations/accessibility.md: single-letter shortcuts conflict with assistive technology, so keyboard access uses focus order and modified shortcuts. | - |
| w95-08-36 | An access key may move to a control and return focus to the control the user came from. | adopt | After a list's side button acts, focus returns to the list. | interaction, accessibility |
| w95-08-37 | OK and Cancel typically have no access keys; ENTER and ESC reach them. | adopt | ENTER confirms and ESC cancels. | popover-dialog, button |
| w95-08-38 | ENTER always runs the default button; with no default a control may use it. | adopt | | button, interaction |
| w95-08-39 | Validate input as close to the point of entry as possible: refuse it, or alert with visual and audio feedback; a message box if repeated. | adapt | Validate on blur and show an inline error with icon plus word plus colour; audio feedback is left. | text-field, form, inline-message |
| w95-08-40 | Reduce invalid input with constrained controls (check boxes, option buttons, drop-downs) and sensible default values. | adopt | | form |
| w95-08-41 | If entry-time validation is impossible, validate on leaving the control, on commit, or on close; then keep the window open, show a message and set focus on the bad control. | adopt | On submit, show an error summary and move focus to the first field with a problem. | form, inline-message, accessibility |
| w95-08-42 | Properties show in several ways (folder columns, icon image, toolbars, status bars); the common one is a property sheet. | adopt | | panel, popover-dialog |
| w95-08-43 | A property sheet is a modeless window of an object's user-accessible properties, shown by the Properties command; it stays on its object. | adapt | A side panel or dialog opened by a Properties or Details action, bound to the object it was opened for. | panel, popover-dialog |
| w95-08-44 | A property inspector always follows the current selection. | adopt | A details panel that follows the selected row. | panel, data-table |
| w95-08-45 | The property sheet title is the object name plus "Properties", truncated with an ellipsis; the type name if no name; "Selection" for mixed types. | adapt | Title "Name properties" in sentence case; type name for several objects of one type; "Selection" for mixed types. | popover-dialog, writing |
| w95-08-46 | Group many properties in tabbed pages for peer-related sets. | adopt | | tabs, panel |
| w95-08-47 | Give access to the properties of the object's context in the same sheet, preferably with a drop-down that switches page groups instead of more tabs. | adapt | A select above the tabs switches groups; one row of tabs only. | tabs, select |
| w95-08-48 | Make property values transferable and support copying only an object's properties to another object. | adopt | Copy and paste of properties between objects. | interaction, panel |
| w95-08-49 | Property sheets have OK (apply and close), Apply (apply, stay open) and Cancel (discard, close), with an optional Reset. | adapt | Done (apply and close), Apply, Cancel; autosave panels need no buttons; Apple pairs Done with Cancel. | popover-dialog, button, form |
| w95-08-50 | A button on a property page acts on that page; a button outside the pages acts on the whole window. | adopt | | popover-dialog, form |
| w95-08-51 | Put OK, Cancel and Apply outside the pages; changes persist across tab switches and are applied or discarded together. | adopt | One footer for the whole dialog; tab switches keep pending changes. | popover-dialog, tabs, form |
| w95-08-52 | For page-by-page application, put the buttons on every page in the same place and apply or ask on page switch. | adapt | Prefer one footer; if pages apply separately, each page has its own footer in the same place. | popover-dialog, tabs |
| w95-08-53 | Include a sample of the object showing the effect of a property change, using the affected part of the object. | adopt | A live preview in the dialog, using the real selection where practical. | form, popover-dialog |
| w95-08-54 | Closing a property sheet follows the object-close convention; the Close button is not Cancel; with pending changes ask to apply or discard. | adopt | Pending changes prompt with Apply, Discard, Cancel. | popover-dialog, messages |
| w95-08-55 | The pending-changes message box has Yes (apply and close), No (discard and close) and Cancel (stay open). | adapt | Buttons named for actions: Apply, Discard, Keep editing; Apple avoids Yes and No. | messages, popover-dialog |
| w95-08-56 | A property inspector is a toolbar or palette window, ideally configurable as docked or floating. | adapt | A docked panel at the trailing edge; floating is left. | panel, app-shell |
| w95-08-57 | An inspector applies changes at once to the selected object. | adopt | | panel, form |
| w95-08-58 | Inspector and sheet can coexist: the inspector holds common properties, the sheet the full set; several inspectors per object type. | adopt | | panel, popover-dialog |
| w95-08-59 | Let the user switch between sheet and inspector behaviour, for example a lock to the current object. | adopt | A lock button on the details panel that stops it following the selection. | panel |
| w95-08-60 | For a multiple selection show all objects' properties in one sheet, with controls in the mixed-value look where values differ; still allow individual sheets. | adopt | Mixed values shown with a dash and the word Mixed. | panel, checkbox-radio, form |
| w95-08-61 | For a multiple selection that needs individual access, add a list or drop-down to switch objects. | adopt | | panel, select |
| w95-08-62 | For a heterogeneous selection, show the intersection of the properties; if the container treats them as one type, that type's properties. | adopt | | panel |
| w95-08-63 | A grouped set shows the properties of the group object, not of a plain multiple selection. | adopt | | panel |
| w95-08-64 | A dialog box gets information needed to carry out a command or task. | adopt | | popover-dialog |
| w95-08-65 | The dialog title is the command's name, without an ellipsis and without the menu title unless needed (Print; Insert Object). | adopt | Sentence case: "Print", "Insert object". | popover-dialog, writing |
| w95-08-66 | Dialogs usually have OK and Cancel; OK applies and closes; Cancel discards and closes; OK is typically the default. | adapt | A primary confirm button named for the action (Apple: not OK) and Cancel; the confirm button is the default except when destructive. | popover-dialog, button, messages |
| w95-08-67 | Other buttons may be added or replace OK and Cancel; labels are clear and concise. | adopt | One or two words naming the result. | button, writing |
| w95-08-68 | Orient dialog controls in reading order, with the primary field at the upper left, also within groups. | adopt | | form, layout |
| w95-08-69 | Put major buttons stacked at the upper right or in a row at the bottom, the most important first, with OK and Cancel grouped. | adapt | A footer row at the trailing end: Cancel, then the primary button last (Apple puts the default trailing). | popover-dialog, button, layout |
| w95-08-70 | Other button arrangements are allowed for a compelling reason, such as compass buttons; a button that supports another control goes next to it and is not the default. | adopt | | popover-dialog, form |
| w95-08-71 | Use the system's common dialogs where they fit; custom ones keep to their function and look. | adapt | One reusable dialog pattern per task; a custom font picker resembles the standard one. | popover-dialog |
| w95-08-72 | The Open dialog browses the file system and opens a chosen file; its title reflects the command that shows it. | adapt | A file picker dialog titled for the command (Open file, Choose file). | popover-dialog, form |
| w95-08-73 | The system Open dialog handles long names, drag and drop and icon menus, and shows extensions only on the user's option. | leave | outside the desktop-only scope: the operating system's file dialog. | - |
| w95-08-74 | Open a file by selecting it and choosing Open, typing a name, using its pop-up menu, or double-clicking; Cancel closes without opening. | adopt | | popover-dialog, data-table |
| w95-08-75 | Opening a shortcut opens its target, and the window title shows the original file's name. | leave | outside the desktop-only scope: Windows shortcut files. | - |
| w95-08-76 | The file list reflects the current path and the Files Of Type filter, including matching shortcuts. | adopt | | data-table, select |
| w95-08-77 | A Look In drop-down shows the current folder and its path, to go up the tree; tool buttons sit beside it. | adapt | A breadcrumb with each level clickable; a toolbar beside it. | page-header, top-bar, nav-item |
| w95-08-78 | Set the default folder from context: the location the file was opened from, else an application default. | adopt | | popover-dialog, form |
| w95-08-79 | The user changes the path by the Look In list, a container in the list, or a typed path; Cancel does not change the path; keep the path between openings; per instance. | adopt | | popover-dialog |
| w95-08-80 | The application sets the default Files Of Type filter (last file, last user choice, or one type). | adopt | | select, form |
| w95-08-81 | The filter changes by the drop-down or by typing a pattern such as *.txt; an unsupported typed type shows the control in the mixed state. | adapt | A file type select plus a search field; unsupported types show "Other". | select, text-field |
| w95-08-82 | List supported file types with descriptions from registered type names ("Text Documents") and an "All Files" entry. | adopt | | select |
| w95-08-83 | Typed names without an extension try the default or selected type, then any file with that name; several matches select the first and show a message. | leave | outside the desktop-only scope: file association and extension resolution of the operating system. | - |
| w95-08-84 | Typed names with an extension are checked against the default, registered and listed extensions, else treated as part of the name. | leave | outside the desktop-only scope: registered file types and extension handling. | - |
| w95-08-85 | A name in double quotes is used exactly, with no extension added. | leave | outside the desktop-only scope: file name resolution of the operating system dialog. | - |
| w95-08-86 | A missing file gives a message advising the user to check the name and path; invalid characters give a message. | adapt | An inline error in the field naming the problem and the fix. | text-field, inline-message, messages |
| w95-08-87 | The Open dialog only matches names to files; the application checks the file format is valid and tells the user if not. | adopt | | messages, form |
| w95-08-88 | The Save As dialog saves with a name, location, type and format; apps with only private auto-updated files may not need it. | adopt | | popover-dialog, form |
| w95-08-89 | Show Save As for the Save As and Export commands and for Save without a confirmed name; title it for the command. | adopt | | popover-dialog |
| w95-08-90 | Save As looks like Open, but the Save As Type drop-down sets the default type and filters the list. | adopt | | popover-dialog, select |
| w95-08-91 | Preset the file name to the current name; if unnamed propose the type name with a number (Text Document (2)). | leave | Apple says otherwise: reference/apple-desktop/2014-windows.md: name a new document "untitled", lowercase, with no number for the first. | - |
| w95-08-92 | Save to the file's original location if it exists; set the path to where it was last saved; else the default or the user's choice. | adopt | | popover-dialog |
| w95-08-93 | Cancel saves nothing and restores the path. | adopt | | popover-dialog |
| w95-08-94 | List supported types in Save As Type, with a format description as `Type Name [Format Description]`. | adapt | A format select with sentence-case labels, such as "Image [24-bit colour]". | select, writing |
| w95-08-95 | Typed names follow Open's rules: default or selected type appended; extension checked; only the type is set and the application writes the correct format. | leave | outside the desktop-only scope: extension handling and file type registration. | - |
| w95-08-96 | A quoted name saves without an extension; invalid characters or a missing path give a message unless the app handles it. | leave | outside the desktop-only scope: file name handling of the operating system dialog. | - |
| w95-08-97 | Preserve the creation date when saving; copy it from the original if saving via a temporary file. | leave | outside the desktop-only scope: file system metadata. | - |
| w95-08-98 | Table of typed file names and the resulting saved names (My File to My File.txt, quoted names saved exactly, My File. to My File.txt). | leave | outside the desktop-only scope: extension handling of the operating system dialog. | - |
| w95-08-99 | Find and Replace dialogs search for a string and optionally replace it, with options Match whole word only and Match case, and buttons Find Next, Cancel, Replace, Replace All. | adopt | A modeless find bar or panel with these options. | popover-dialog, text-field |
| w95-08-100 | The Print dialog picks what to print, copies, collation and printer, with a button for printer properties. | adopt | A print dialog: printer, range, copies, with a link to printer settings. | popover-dialog, form |
| w95-08-101 | Print Setup is omitted in Windows 95 and later applications. | adopt | No separate print setup dialog. | popover-dialog |
| w95-08-102 | Page Setup sets page elements and layout: paper source, margins (Left 1.25", Right 1.25", Top 1", Bottom 1"), with a Printer button. | adopt | A page setup dialog with margins and paper source and a link to the printer. | popover-dialog, form |
| w95-08-103 | In Page Setup, orientation is the page's, and page properties override the printer's for that page or document. | adopt | | form |
| w95-08-104 | The Printer button opens a supplemental dialog on the default printer with its settings and a Properties button. | adapt | An inline printer summary with a Change link. | form |
| w95-08-105 | The Font dialog lists fonts, styles and sizes (the app may filter them), effects, colour and a sample; use it for a text selection's font. | adapt | A font control with a live sample; the app filters fonts. | form, typography |
| w95-08-106 | The Color dialog shows basic colours and lets users define custom colours, and may start small and expand. | adapt | A swatch grid with a custom colour field that expands; each swatch has a name. | colour, form |
| w95-08-107 | Palette windows are modeless secondary windows of controls, with a shorter title bar holding only Close, titled for the command or toolbar. | adapt | A floating or docked tool panel titled for its toolbar. | panel, tool-page |
| w95-08-108 | A palette window is fixed or sizable; sizability is shown by a size pointer and a Size command; keep size and position. | adapt | Resizable panels show a resize cursor on their edge and remember their size. | panel, divider |
| w95-08-109 | A palette's pop-up menu can hold Close, Move, Size, Always On Top, Properties. | leave | outside the desktop-only scope: window menus and always-on-top palettes. | - |
| w95-08-110 | Always On Top in the palette's properties keeps it on top of its window set; off keeps it in the set but lets other windows cover it. | leave | outside the desktop-only scope: window-level stacking of palettes. | - |
| w95-08-111 | A Properties command on a palette customizes the window or its content. | adopt | A customize action in the panel's menu. | panel, menu |
| w95-08-112 | Messages matter: generic or poorly written messages frustrate users and raise support costs. | adopt | | messages, writing |
| w95-08-113 | Avoid needing a message: check first and disable the command (insufficient disk space). | adopt | | messages, form |
| w95-08-114 | The message box title identifies the context: the object name, optionally followed by the application name; the application name for non-document objects. | adapt | A message names the object it concerns in its first words. | messages |
| w95-08-115 | Never use "warning", "caution" or "error" as the message title. | adopt | The symbol, word and colour carry the type; the title is the situation. | messages, writing |
| w95-08-116 | Message types: Information (OK only, no choices), Warning (needs a decision, potentially destructive), Critical (serious problem needing correction). | adapt | Status always icon plus word plus colour: information, warning, critical, never colour alone. | messages, status-label, inline-message |
| w95-08-117 | Do not use the question mark message symbol. | adopt | | messages, icons |
| w95-08-118 | Custom graphics or animation in message boxes are allowed in moderation, without replacing the standard symbols. | adopt | | messages, icons |
| w95-08-119 | Show a message box only when the application window is active; otherwise alert via the taskbar and show it on activation. | leave | outside the desktop-only scope: taskbar alerts. | - |
| w95-08-120 | Show only one message box per condition; avoid sequences of boxes. | adopt | One message per condition, not stacked. | messages |
| w95-08-121 | A message box may show progress or start-up information that disappears on its own, for noncritical information only. | adapt | A progress dialog with a Stop button that closes on completion; no auto-dismissing text for anything the user must read. | progress, messages |
| w95-08-122 | Message boxes usually hold only command buttons; the default is the most frequent or least destructive option. | adopt | | messages, button |
| w95-08-123 | A message needing only acknowledgement has OK and optionally Help. | adapt | A single "Got it" or "Close" button; Apple allows OK only for purely informational alerts. | messages, button |
| w95-08-124 | For choices, word the message as a question with a button per answer; prefer Yes and No, or name the actions (Save, Delete) if ambiguous. | leave | Apple says otherwise: reference/patterns/messages.md: button titles are one or two verbs that describe the result; avoid "Yes" and "No". | - |
| w95-08-125 | A message box may add a button that corrects the cause, with its result made very clear. | adopt | | messages, button |
| w95-08-126 | Use Cancel to let the user abandon the whole process, with a clear result; use Stop when state cannot be restored. | adopt | Cancel only where state is restored; Stop for interrupting work that cannot be undone. | messages, button |
| w95-08-127 | Message text is clear, concise, and in the user's terms, without jargon or system information. | adopt | | messages, writing |
| w95-08-128 | State the problem, its probable cause and what the user can do, however obvious. | adopt | | messages, writing |
| w95-08-129 | Offer the solution as an option in the message (switch to Landscape now?). | adopt | | messages, button |
| w95-08-130 | Avoid unneeded technical terms and complex sentences. | adopt | | writing |
| w95-08-131 | Avoid blaming phrasing and the word "error" ("Cannot find filename", not "Filename error"). | adopt | | messages, writing |
| w95-08-132 | Be as specific as possible; no more than two or three conditions per message. | adopt | | messages, writing |
| w95-08-133 | Do not rely on default system messages such as MS-DOS extended or Kernel INT 24 messages. | leave | outside the desktop-only scope: MS-DOS and Kernel system messages. | - |
| w95-08-134 | Be brief but complete, within two or three lines; give more through a Help button. | adopt | A short message with a "Learn more" link. | messages, link, writing |
| w95-08-135 | An optional message identification number goes at the end of the text, not in the title. | adopt | A reference code at the end of the message. | messages |
| w95-08-136 | Pop-up windows show more information when an abbreviated form is the main presentation (a full path), and context Help. | adopt | | popover-dialog, tooltip |
| w95-08-137 | Tooltips and the writing tool are pop-up windows; tooltips name toolbar controls. | adopt | | tooltip |
| w95-08-138 | Show a hover pop-up after a time-out (about the double-click speed); remove it by the same measure. | adapt | A delay token for showing and a hide delay that lets the pointer reach it. | tooltip, motion |
| w95-08-139 | A click-triggered pop-up changes the pointer to show it can be clicked; the Select key (SPACEBAR) opens and closes it from the keyboard. | adapt | A pointer cursor on the trigger; SPACE and ENTER open it; ESC closes. | popover-dialog, interaction, accessibility |
