---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: Microsoft Windows User Experience: Chapter 9 Secondary Windows
document: windows-1999
chapters:
  - Chapter 9 Secondary Windows
source: https://aresluna.org/ui-style-guides/Windows/Windows%20User%20Experience%20%E2%80%93%C2%A0Official%20Guidelines%20for%20User%20Interface%20Developers%20and%20Designers%20(1999).pdf
pages: PDF pages 229-272 (printed pages 207-250)
read: in full
---

# Chapter 9 Secondary Windows (Windows 1999)

## What it covers
The chapter covers windows that support and supplement a primary window: property sheets, dialog boxes, palette windows, message boxes and pop-up windows. Its sections run: Characteristics of Secondary Windows (appearance, size, layout, modality, links with other windows, unfolding, cascading, placement, default buttons, navigation, hyperlinks, validation), Property Sheets and Inspectors, Dialog Boxes (title text, commands, layout, the common dialog boxes: Open, Save As, Browse for Folder, Find and Replace, Print, Page Setup, Font, Color), Palette Windows, Message Boxes and Pop-up Windows. The real chapter title matches the given heading. PDF page 228 is blank and PDF page 273 is the Part 3 divider (Design Specifications and Guidelines).

## Principles
- A secondary window gets or shows supplemental information, often about the objects in the primary window; it is not a second primary window.
- Layout, consistency and aesthetics of secondary windows affect readability and the usability of the whole application.
- Because modal windows restrict choice, use them only when more information is needed to finish a command or when further interaction must be blocked until a condition is met.
- Validate input as close to the point of entry as possible, and do not make users enter valid data before they can leave a control.
- Show state the way the user last left it, so repeated tasks are easy and the interface is stable.
- Messages are an important part of the interface; poor ones frustrate users and raise support costs. Better still, avoid the situation that needs a message.

## Rules and values
### Characteristics of Secondary Windows
- A secondary window typically has no taskbar entry. It gets or shows supplemental information often related to objects in the primary window.

### Appearance and Behavior
- A typical secondary window has a title bar and frame; it moves by dragging the title bar or by Move on its shortcut menu. It usually has no Maximize or Minimize buttons; a Close button may dismiss it.
- The title text describes the purpose of the window and depends on its use. The title bar has no icons.
- Figure 9.1: a secondary window with title text, a What's This? button and a Close button.
- You may show status information in a secondary window but avoid the status bar control used in primary windows.
- It has a shortcut menu for the window, opened as in primary windows by a secondary click on the title bar.
- It can have a What's This? button in the title bar to show context-sensitive Help for its controls.

### Size
- A secondary window is typically smaller than its primary window and smaller than the minimum display resolution. As a general rule, avoid any secondary window larger than 263 dialog units by 263 dialog units. A dialog unit (DLU) is a device-independent layout measure based on the current system font.
- Recommended property sheet sizes: 252 DLU wide by 218 DLU high; 227 DLU wide by 215 DLU high; 212 DLU wide by 188 DLU high. These keep the window from being too large at most resolutions and still leave room for supporting information such as Help windows.

### Layout
- Spend design time on the layout of the controls; consistency and aesthetics help readability and comprehension. See Chapter 8 for control layout and Chapter 14 for an overview.

### Modeless vs. Modal
- A modeless secondary window lets the user work in it or in the primary window, as with primary windows. It suits repeated actions (finding a word, formatting text properties).
- A modal secondary window requires the user to finish in it and close it before any other interaction outside it. It can be modal only with respect to its primary window.
- Limit modal windows to when extra information is needed to complete a command or when further interaction must be blocked until a condition is met.

### Interaction with Other Windows
- A dependent secondary window (most common) opens only from a command in its primary window. Close it when the primary closes; hide it when the primary is hidden or minimised.
- An independent secondary window can be opened without a primary window (a property sheet from the Properties command on a desktop icon's menu). It can usually be closed regardless of any primary window's state unless the relationship is obvious.
- Activating and deactivating a secondary window is like any window. For the mouse, activate as for a primary window. For the keyboard use Alt+F6 to switch between a modeless secondary window and its primary window, or between peer modeless secondary windows of the same primary. If a shortcut key opens the secondary window, use it to activate the window when already open. A secondary window that appears independently of its parent (a desktop icon's property sheet) can also be reached with Alt+Tab.
- Activating a primary window brings all its dependent secondary windows to the top in the same Z order; activating a dependent secondary window brings its primary window and peers to the top.
- An activated secondary window goes to the top of its peers' Z order. When a peer is activated, the earlier topmost secondary window stays above the primary but behind the new one. A dependent secondary window is always higher in the Z order than its primary window.
- A secondary window can be topmost among its peers. Typically only for palette windows, and then give users an Always on Top property setting. With several topmost windows, manage them in their own Z order within the topmost set.
- Avoid a topmost secondary window appearing over another application's primary or dependent windows when the user activates that application, unless the topmost window can apply to that application's windows.
- When a command opens a secondary window, use the operation's context to set the content. In property sheets, set property values to represent the selection.
- Show a secondary window in the state the user last left it (an Open dialog keeps the current folder), after checking the settings suit the current display. With tabbed pages, show the last page viewed.
- If a task needs a fixed sequence or starting state (a wizard, entering a database record), show a fixed or consistent presentation, such as always the first entry field.

### Resizing and Unfolding Secondary Windows
- A secondary window gives concise, predefined information. Avoid making it resizable unless it helps the user (re-arranging, showing more information). If it is resizable, adjust the presentation of all elements.
- An unfold button expands the window to reveal more options as progressive disclosure: a command button whose label includes » (Figure 9.2). Clicking expands to the alternative size; optionally it can refold. Good for a fixed set of options seldom needed.

### Cascading Secondary Windows
- A command button can open another secondary window for more options. If the new window is independent, close the first and show only the new one. If it supplies information for a field of the first, keep the first displayed with the dependent window on top, offset slightly right and below. Limit cascading to a single sublevel.

### Window Placement
- First opening: a place that is convenient to reach and shows the whole window. On multiple monitors, show it on the same monitor as its primary window. Otherwise centre it horizontally in the primary window, just below the title bar, menu bar and any docked toolbars. If the user moves it, open it there next time, adjusted to the current display.

### Default Buttons
- Assign Enter to a default command button; the system marks it with a bold outline.
- Make it the most likely action, such as a confirmation or applying the window's transactions. Avoid making an irreversible or destructive action the default (not Replace All in a find and replace window).
- The default can change while the user works: if focus goes to a command button that is not the default, it temporarily becomes the default (default appearance moves to it). If focus goes to a non-button control, the original default resumes.
- A default button is a common convention but not required: with no suitable button, or when Enter is needed elsewhere (new lines in a multi-line text control), define none. While a control that needs Enter has focus, you can have no default and restore it when focus leaves.
- Optionally, double-clicking a single-selection control (option button, single-selection list) sets the option and runs the default button's action.

### Navigation in Secondary Windows
- With the mouse, click a field or control; for buttons this also activates them (check box toggles, command button runs).
- Keyboard: Tab and Shift+Tab move to the next and previous control. Set each control's navigation order to follow reading order: left to right and top to bottom in western countries, with the main control in the upper left.
- Static text fields can provide access to controls without labels; when the user navigates to the label, focus moves to the associated control. Order controls in a logical sequence through groups of related controls. Command buttons for overall window transactions usually come last.
- Not every control needs a Tab stop: Tab moves to the current choice of an option button group, not between its options (arrows do that). A group of check boxes gives Tab access to each box because they are independent. Combo boxes, drop-down combo boxes and spin boxes count as single controls for navigation.
- Optionally use arrow keys between controls where the interface does not need them (Up and Down between single-line text boxes, or within a group of check boxes or command buttons). Always use arrow keys between option buttons and within list boxes.
- Define access keys (hold Alt plus the letter in the label). Unmodified alphanumeric keys also navigate if the focused control does not use them for input: on a check box, pressing a letter moves to the control with that access character. In a text box or list box the key is input, so Alt is required.
- An access key moves to the control and has the same effect as a click (a command button access key runs its action). Use unique access keys in a window; if two controls share one, pressing it moves focus to the next match without activating.
- An access key can send focus to a control and then return it to the control the user came from (a button that changes a list box returns focus to the list box).
- Avoid access keys on OK and Cancel: Enter and Esc should serve those. Enter always goes to the default button, if one exists, and runs it. With no default button, Enter can serve a control.

### Hyperlinks in Secondary Windows
- Use a link to a Web page for supplemental or related information about the topics in the window. Do not use links in place of the standard OK and Cancel buttons or other actions.
- Build a link with a text box without a visible border, or the WebBrowser control. Follow system conventions: system link colours, and the hand pointer over the link.
- Say what happens on click or why the user would want to click, since connecting can be costly, slow or unavailable. Avoid "click here".

| Correct | Incorrect |
|---|---|
| Register your product online | Click here to register your product |
| Online Support | For product support, click here |

### Validation of Input
- Validate as close to the point of input as possible, ideally on typing or choosing. Either disallow the input or give sound and visual feedback such as balloon tips. A message box is fine, especially after repeated invalid input. In every case give enough information to enter the right data. Avoid requiring valid data before the user can navigate away from a control.
- Reduce invalid input with controls that limit choices (check boxes, option buttons, drop-down lists) or by presetting a reasonable default.
- If you cannot validate at entry, validate when the user leaves the control, or else when the transaction is committed or the user tries to close the window. Leave the window open, show a message, and after the user dismisses it set focus to the control with the bad data.

### Property Sheets and Inspectors
- Properties show in several ways: folder view columns, an icon's image and name, toolbars, status bars, scroll bars. Secondary windows are another way, in two forms: property sheets and property inspectors.

### Property Sheet Interface
- A property sheet is a modeless secondary window showing the user-accessible properties of an object (viewable but not necessarily editable). Show it on the Properties command for an object, or when focus is on the object and the user presses Alt+Enter.

### Property Sheet Interface (Title Bar Text)
- It identifies the object. Book title capitalization. If the object has a name, use the name and the word "Properties". If name plus "Properties" is too wide for the title bar, the system truncates the name and adds an ellipsis. With no name, use the object's type name.
- For several objects, use the type name; if types differ, use the word "Selection" in place of the type name.

### Property Pages
- Group many properties as sets. Two ways to reach groups. The first is the tabbed property page: each set is a page with a tab named for the set. Use tabbed pages for peer-related sets (Figure 9.3: a Cell Properties sheet with tabs Font, Alignment, Number; Font list, Font style, Size, Effects, Sample, and OK and Cancel).
- You may also give access to the properties of the object's context or of hierarchically related objects in the same sheet (text properties plus its paragraph; a cell plus its row and column). More tabs can do this, but a drop-down list that switches between groups of tabbed pages is better, and also replaces multiple rows of tabs (Figure 9.4: a Text Properties sheet with a View drop-down and tabs Font, Paragraph, Tabs, Column and others). Multiple rows of tabs cause usability problems; do not use them.
- Where possible make the property values transferable (Copy and Paste or drag for text in text boxes and items in list boxes).

### Property Sheet Commands
- Property sheets usually allow changing values then applying them. Common buttons:

| Command | Action |
|---|---|
| OK | Applies all pending changes and closes the property sheet |
| Apply | Applies all pending changes but leaves the property sheet open |
| Cancel | Discards pending changes and closes the sheet; does not cancel or undo changes already applied |

- Optionally support a Reset command that cancels pending changes without closing.
- Other command buttons are allowed, but their place matters. A button on a page implies the action applies only to that page; a button outside the page but inside the window applies to the whole window.
- Place the common transaction buttons OK, Cancel and Apply outside the pages, since users see pages as grouping or navigation. A change on one page is not applied when the user switches pages; after changes on a second page, OK or Apply applies the changes on both pages (Cancel discards both).
- Avoid a Help button; needing one may mean the interface should be simpler (layout, text, flow). Do give context-sensitive Help for each control.
- If groups must be applied page by page, put OK, Cancel and Apply on the pages, always in the same place on each page. On switching pages either apply the changes of that page, or ask in a message box whether to apply or discard.
- A sample can illustrate how a changed property affects the object: include the affected part of the object (part of the selected text for a text sheet); if impractical, an illustration of the object type.

### Closing a Property Sheet
- Closing follows the convention for closing the content view of an object, such as a document. Do not read Close as Cancel. With uncommitted changes, consider asking the user to apply or discard in a message box (Figure 9.5: "You have property changes that have not been applied. Do you want to apply these now?" with Yes, No, Cancel). With no unsaved changes just close.
- Yes applies the properties and closes both windows. No discards the pending changes and closes both. Add a Cancel button to let the user cancel closing the sheet.

### Property Inspectors
- A property inspector is a dynamic viewer that reflects the properties of the current selection. Different from a property sheet: a property sheet, even modeless, is typically modal about the object it shows, and keeps showing the original object if the selection changes; an inspector always follows the selection.
- Usually built as a palette window or toolbar (Figure 9.6: a Text Properties palette with a font drop-down, size and B, I, U). Better: a palette window the user can also configure as a docked toolbar.
- A first control, such as a drop-down list box naming the object viewed, can let the user view another object's properties in the inspector.

### Property Inspectors (Title Bar Text)
- Use the same conventions as a property sheet.

### Property Inspector Interaction
- Apply changes dynamically: change the property value in the selected object as soon as the user changes the control.

### Other Alternatives
- Inspectors and property sheets can be used together: common properties in an inspector and the complete set in the sheet; several inspectors for different object types.
- Optionally let the user switch between sheet and inspector behaviour, for example a control that locks the inspector view to the current object.

### Properties of a Multiple Selection
- Show the properties of all selected objects in one property sheet or inspector rather than several windows. Where values differ, show the controls in the mixed-value (indeterminate) appearance. When objects are selected and asked for one by one, separate sheets are allowed.
- If individual properties must remain reachable in a multiple-selection sheet, add a list box or drop-down list to switch between the objects.

### Properties of a Heterogeneous Selection
- With different types, show the intersection of the properties. If the container treats them as one type, show properties of that type only (text plus an embedded circle treated as part of the text stream: only text properties).

### Properties of Grouped Items
- Do not treat a multiple selection as a group. A group is a stronger relationship and is itself an object with its own properties and operations. For a grouped set, show the properties of the group; members' properties may or may not be included.

### Dialog Boxes
- A dialog box exchanges information between user and application. Use one to get information needed to carry out a command or task.

### Dialog Boxes (Title Bar Text)
- Make the title the name of the command that opened it (menu item, shortcut menu item, cascade item or button). Book title capitalization.
- Do not include an ellipsis in the title even if the menu command has one, except when the title is too wide for the window. Avoid the menu title unless needed to make a sound title: for File Print... the title is Print (not Print... or File Print); for Insert Object... it may be Insert Object.

### Dialog Box Commands
- Dialog boxes usually have OK and Cancel. OK applies the values and closes the window; Cancel ignores the changes, closes the window and cancels the chosen operation. They work best for setting parameters of one command. Normally OK is the default button on opening.
- Other buttons can be added or used instead. Label buttons with their purpose, as concisely as possible; long labels slow scanning. Follow the command button conventions.

### Dialog Boxes (Layout)
- Orient controls in reading direction: left to right and top to bottom for roman alphabets. Put the primary field as close to the upper left as possible. Do the same for controls inside a group.
- Put the major command buttons either stacked along the upper right border or in a row across the bottom. Put the most important button, typically the default, first in the set. Group OK and Cancel together.
- Other arrangements are allowed with a compelling reason, such as a natural mapping (North, South, East, West in a compass layout). A button that changes or directly supports another control may sit next to it; avoid making it the default, since users expect the default in the usual place.

### Common Dialog Box Interfaces
- The system supplies prebuilt interfaces for common operations; use them where appropriate. You can extend them: add new functions in the toolbars or on the right side or bottom of the common dialog.
- If you make your own, stay consistent with the basic functions and the guidelines (a font property sheet should look and work like the common Font dialog box).

### Open Dialog Box
- Browses the file system, including the network, and has controls to open a file (Figure 9.7: Look in list, shortcut bar with History, Desktop, My Documents, My Computer, My Network Places, File name, Files of type, Open and Cancel). Use for File Open and for Browse buttons. Set the title to match the command.
- The system dialog handles long file names, drag and drop, and icon shortcut menus. It shows file name extensions only for registered types when the user chooses to see them.
- To open a file: select it or type the name in File name and click Open, or use the file's shortcut menu Open; double-click is a shortcut. Cancel closes without opening.
- Opening a shortcut icon opens the target file, and the primary window title shows the name of the original file, not the link.
- The file list reflects the current path and the type filter in Files of type, and includes shortcut icons whose targets match the filter.
- The Look in drop-down list shows the current directory and its hierarchy and lets the user go up the tree. Tool buttons beside it give common functions. A list of shortcuts to key places (History, Desktop, My Documents) is included.
- Set the default directory by context. If the user opened the file directly (from the file system or the Open dialog), use that location. If the user started the application directly, use My Documents or a subfolder your application made there.
- The path changes by choosing another item in Look in, choosing a folder in the file list, clicking an icon in the common places list, or typing a valid path in File name and clicking Open.
- Cancel does not change the path. Always keep the last path between openings. If several files can be open, use the path of the last file opened, not the active child window; with several instances of the application, keep the path per instance.
- The File name box accepts HTTP addresses (URLs) and FTP paths and keeps a history of recent names. An optional thumbnail view exists for common file types; add a thumbnail extractor for your own type.
- Your application sets the default Files of type filter: the last file opened, the last type the user chose, or a fixed type that suits the context. The user changes it by choosing another type or typing a filter like *.txt in File name and clicking Open (typing an extension also sets Files of type). If the application does not support that type, show Files of type in the mixed (indeterminate) appearance.
- List the file types your application supports in Files of type, described by the registered type names ("Text Documents"). An "All Files" entry may show all files in the folder.
- Rules for a typed file name:
  - No extension: the system uses the application's default extension or the Files of type setting (Sample Document becomes Sample Document.doc; with Text Documents (*.txt), Sample Document.txt). If that finds nothing, it tries a file with the same name regardless of extension from the list; with several matches, it selects the first and shows a message box that multiple files match.
  - With an extension: the system first checks whether it matches the default type, another registered type, or an extension in Files of type. If not, it tries the application's default type or the current type setting (WordPad opens "A Letter to Dr. Jones" if the file's type matches .doc or the current type, because "Jones" is not a registered type). On failure it follows the no-extension behaviour.
  - Double quotation marks at both ends: taken exactly, without the marks and without adding an extension ("Sample Document" is Sample Document).
  - File not found: a message box says the file cannot be found and to check the name and path; the application may handle this itself.
  - Invalid characters: a message box tells the user.
- The dialog only matches a name to a file. The application checks that the file format is valid and tells the user if not.

### Save As Dialog Box
- Saves a file under a name, location, type and format (Figure 9.8: Save in, File name, Save as type, Save and Cancel). Usually provided by applications that create several user files; an application that keeps only private data files and updates them itself may not need it.
- Show it on Save As, on similar file commands such as Export File, and on Save when no name has been given or confirmed. For other save tasks, set the title to match the command.
- Like the Open dialog, except that Save as type sets the default type of the saved file and also filters the file list.
- Click Save to save under the name in File name. Preset it to the file's current name. If unnamed, propose one from the registered type name (Text Document (2)) or from the document data (first sentence, subject line, title property).
- Save in shows the immediate container. If the file exists, save it in its original place: the current path is always where it was last saved. A never-saved file goes to the application's default path (typically in My Documents) or to where the user chooses.
- Cancel saves nothing and restores the original path.
- List supported file types in Save as type, adding a format description if needed (a bitmap's format may be monochrome, 16-, 256- or 24-colour with the same type). Use the form: Type name [format description].
- Preserve the creation date of files the user opens and saves. If you save through a temporary file, delete the original and rename the temporary, copy the creation date from the original, since system file management may depend on the identity of the original file.
- A typed name: with no extension, use the Save as type setting or the default type; with an extension, check it against the default or a registered extension and save as that type (extension hidden unless extensions are shown); otherwise treat the extension as part of the name and append the one from Save as type. This sets only the type; your application must write the correct format. A name in double quotation marks is saved with no extension appended; a registered extension makes it that type. Invalid characters or a missing path give a message box, unless the application handles them.

| What the user types | How the system saves the file | Description |
|---|---|---|
| Sample Document | Sample Document.txt | Type from the Save as type setting or the default type |
| Sample Document.txt | Sample Document.txt | Type must match the default type or a registered type |
| Sample Document for Mr. Jones | Sample Document for Mr. Jones.txt | ".Jones" is not a registered or listed type, so the type comes from the setting or default |
| Sample Document for Mr. Jones.txt | Sample Document for Mr. Jones.txt | Type must match a registered type or one in the list |
| "Sample Document" | Sample Document | Type unknown; saved exactly as between the quotes |
| "Sample Document.txt" | Sample Document.txt | No type appended; saved exactly as between the quotes |
| Sample Document. | Sample Document. .txt | Type from the Save as type list or the default type |
| "Sample Document." | Sample Document. | Type unknown |
| "Sample" Document | File is not saved | A message box says quotation marks cannot be used in a file name |

### Browse for Folder
- Lets the user pick a folder (Figure 9.9: "Move the selected item(s) to the folder:", a folder tree with Desktop, My Documents, My Computer, My Network Places, a Folder box, OK, Cancel, New Folder). Use it only when the user selects a destination (Move To, Copy To). You can set the default folder.
- Do not use it for general browsing; it does not show folder contents. Add a New Folder button to allow creating folders.

### Find and Replace Dialog Boxes
- Controls that search for a string and optionally replace it with another (Figure 9.10: Find what, Replace with, Match whole word only, Match case, Cancel; the other button labels are OCR unclear, PDF page 257).

### Print Dialog Box
- Choose what to print, the number of copies and the collation order; choose a printer; a button gives shortcut access to its properties; add and find printers on the network (Figure 9.11: tabs General, Layout, Paper/Quality; Select Printer; Status, Location, Comment; Print to file; Find Printer; Page Range All, Pages with the hint "Enter either a single page number or a single page range. For example, 5-12"; Print, Cancel, Apply).

### Page Setup Dialog Box
- Controls for page element properties and layout (Figure 9.12: paper Size and Source, Orientation Portrait and Landscape, Margins in inches Left 1.25, Right 1.25, Top 1, Bottom, OK, Cancel, Printer).
- Page orientation here belongs to the page, not the printer; the page's properties usually override the printer's, only for printing that page or document.
- The Printer button shows a supplemental dialog on the default printer (Figure 9.13: Name, Status, Type, Where, Comment, Properties, OK, Cancel).

### Font Dialog Box
- Shows installed fonts and point sizes; the application can filter the list to the fonts that apply. Shows or sets the font properties of a text selection (Figure 9.14: font list, Effects Strikeout and Underline, Color, Script, Sample AaBbYyZz, and a note "This is an OpenType font. This same font will be used on both your printer and your screen.").

### Color Dialog Box
- Shows available colours and controls to define custom colours; use it to let users choose an object colour (Figure 9.15, unexpanded: Basic colors grid, Custom colors grid, Define Custom Colors >>, OK, Cancel).
- The Basic colors control shows a default set whose size depends on the installed display driver. The Custom colors control lets users define more colours with the selection controls in the window.
- Show the dialog first as a smaller window with only Basic colors and Custom colors; let the user expand it to define more (Figure 9.16: expanded with a colour field, Hue, Sat, Lum, Red, Green, Blue, Color|Solid and Add to Custom Colors).

### Palette Windows
- Modeless secondary windows presenting a set of controls (a toolbar shown as a window is a palette window). Their title bar is shorter than the normal one, and holds only a Close button (Figure 9.17).

### Palette Windows (Title Bar Text)
- Use the name of the command that shows the window or the name of the toolbar it shows. The system gives default size and font settings for palette title bars (read them with SystemParametersInfo). Book title capitalization.

### Palette Windows (Window Design)
- Palettes may be a fixed size or, more usually, user-sizable. Two cues show it is sizable: the pointer changes to the size pointer, and the shortcut menu has a Size command. Keep the window's size and position so it can be restored if it or its primary window is closed.
- The title bar and border give access to the window shortcut menu. Its commands can include Close, Move, Size (if sizable), Always on Top and Properties (Figure 9.18).
- The Always on Top command or property lets the user keep the palette at the top of the Z order of its window set. If cleared, the palette stays within its set but other windows of the set can cover it.
- An optional Properties command lets the user edit window properties such as Always on Top or customise the palette content.

### Message Boxes
- A secondary window that shows a message about a situation or condition. Poor messages frustrate users and raise support costs, so design them well. Better to avoid the situation: check free disk space before the operation and disable the command, using a balloon tip or status bar message to say why.

### Message Boxes (Title Bar Text)
- Identify the source of the message, usually the name of the object. A message from editing a document uses the document name, optionally followed by the application name. A message from a non-document object uses the application name.
- The source matters in a multitasking environment where messages may not follow current user interaction, and where embedded objects from different applications run different code.
- Do not use descriptive text such as "warning" or "caution" in the title: the symbol already shows the type. Never use the word "error" in the title; it gives no useful information. Use book title capitalization.

### Message Box Types
- A message box usually has a symbol showing the kind of message:

| Message type | Description |
|---|---|
| Information | Gives information about the result of a command; offers no choices; the user acknowledges with OK |
| Warning | Alerts the user to a condition that needs the user's decision and input before going on, such as an action with potentially destructive, irreversible results; may be a question, for example "Save changes to MyReport?" |
| Critical | Tells the user of a serious problem that needs intervention or correction before work can continue |

- Do not use the question mark symbol (Figure 9.19): it is supported only for backward compatibility. It does not mark a specific kind of message, any message can be phrased as a question, and users confuse it with Help.
- You may use your own graphics or animation, but limit it and do not define new graphics to replace the standard symbols.
- A message box disrupts the task, so show it only when the application window is active; if not active, use the application's taskbar button to alert the user, then show the box after activation. Show one message box per condition; a sequence of boxes confuses users.
- Message boxes can also give information or status without needing dismissal, such as a progress message box that disappears when the process ends (Figure 9.20: "Updating links..." with a progress bar, "70% Complete", and a Stop button). A start-up window naming the product and copyright can close itself after loading. Neither needs a symbol. Use this for non-critical messages only; some users cannot read it in the short time. If it has information of lasting value, give another way to reach it, such as an About dialog.

### Command Buttons in Message Boxes
- Usually only command buttons. Make the most frequent or least destructive option the default. Add other control types only after weighing the complexity.
- A message that needs only acknowledgment gets OK and, optionally, Help. A message that needs a choice gets a button per option. Use OK and Cancel only when the user can continue or stop. Use Yes and No when the user must decide how to proceed (Figure 9.21: a Word message about lines being too long, "Do you want to switch to Landscape mode now?", Yes and No).
- If those choices are too ambiguous, label buttons with specific actions (Save, Delete).
- A button can correct the cause of the message (open another application window); label it clearly with its result.
- Cancel implies restoring the state of the process that started the message. If Cancel interrupts a process that cannot be restored, use Stop.
- Where the user may also need to cancel the whole process, add a Cancel button, clearly labelled (Figure 9.22: "Replace existing copy of 'My Favorite Document'?" with Yes, No, Cancel).
- Enable the title bar Close box only if the message includes a Cancel button; otherwise its meaning is ambiguous.
- A Help button is optional for messages that need more detail, so the text can stay short.

### Message Box Text
- Clear, concise, in terms the user knows: no technical jargon or system detail. Try not to exceed two or three lines.

### Message Box Text (Presentation)
- Use complete sentences with ending punctuation ("The date is too far in the future." not "Date too far in future").
- Avoid contractions, especially in technical messages; they may slow comprehension.
- State the problem, its probable cause if known, and what the user can do, however obvious.

| Correct | Incorrect |
|---|---|
| There is not enough disk space to save this file. Free additional space on this disk, or save the file to a different disk. | Insufficient disk space. |

- Be as specific as possible; avoid combining more than two or three conditions in one message. If a file cannot be opened for several reasons, write one message per condition.
- Consider making the solution an option in the message ("...Do you want to switch to Landscape mode now?" with Yes and No).
- Avoid multi-step solutions; users remember two or three simple steps at most. For more, give general instructions or a Help button for a topic. Present steps in order.

| Correct | Incorrect |
|---|---|
| Remove the floppy disk, and then shut down the computer. | Shut down the computer after you remove the floppy disk. |

- Give only the background the user needs to understand; add enough for an advanced user or support person to diagnose. A Help button can open a topic with more.
- Replace general system messages (MS-DOS extended error messages) with your own specific ones.
- You may add a message identification number for support; put it at the end of the message text, not in the title bar.
- Avoid support or country-specific information that may not be available to all users.
- Use confirmation messages ("Are you sure you want to...") judiciously; a better option is to say what the effect of the choice will be.

### Message Box Text (Terminology)
- Use terms the audience understands; avoid unnecessary technical terms and sentences ("picture" in context, not "picture metafile").
- Use consistent words for similar situations; these have the same meaning and should be one phrase: Not enough memory; There is not enough memory; There is not enough free memory; Insufficient memory; No memory was available; Your computer does not have sufficient memory; Memory resource is not enough; Ran out of memory; You may be out of memory.

| Message type | Sample message |
|---|---|
| Not enough memory | There is not enough memory to display the object. Save your work, close other programs, and then try again. |
| Not enough disk space | There is not enough disk space to complete the operation. Delete some unneeded files on your hard disk, and then try again. |
| File not found | The program cannot find the file filename. |
| Re-running setup | The filename file is missing. Run Setup again to reinstall the missing file. For more information about running Setup, press F1. |

- Avoid "please" except: when asking the user to wait ("Please wait while Setup copies files to your computer."), when asking to retype required information ("The password is incorrect. Please type the correct password."), or when the user is otherwise inconvenienced.
- Avoid phrasing that blames the user or implies user error. Use "Cannot find file name" instead of "File name error". Avoid the word "error" altogether.
- Do not anthropomorphise: "The node cannot use any of the available protocols." not "The node does not speak any of the available protocols."

### Pop-up Windows
- Show more information when an abbreviated form is the main display (the full path of a field that shows it abbreviated). Also used for context-sensitive Help (Figure 9.23: a Features pop-up with "Specifies the size of the paper which is loaded in the cassette and is ready for printing."). ToolTips and balloon tips naming toolbar controls are also pop-up windows.
- How it opens depends on use: pointing at an object, clicking an object or its keyboard equivalent, or clicking an explicit command.
- When pointing opens it, show it after a time-out. Standard ToolTip controls handle time-outs; for your own implementation use the current ToolTip settings (get them with a TTM_GETDELAYTIME message to a ToolTip).
- When clicking opens it, change the pointer to show a pop-up exists and needs a click. From the keyboard, the Select key (Spacebar) opens and closes it.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| w99-09-01 | A secondary window has no taskbar entry and holds supplemental information about the primary window's objects. | adapt | Dialogs, panels and popovers are layers over the page; the page has no taskbar. | popover-dialog |
| w99-09-02 | A secondary window has a title bar and frame, moves by dragging the title bar, and normally has no Maximize or Minimize buttons; a Close button may dismiss it. | adapt | A dialog has a title row with a close button; it is not draggable by default; no minimise or maximise. | popover-dialog |
| w99-09-03 | The title text states the purpose of the window; the title bar has no icons. | adopt | | popover-dialog, writing |
| w99-09-04 | A secondary window may show status information but not the primary status bar. | adopt | | popover-dialog |
| w99-09-05 | A secondary window has a shortcut menu opened from the title bar. | leave | outside the desktop-only scope: operating-system window menu. | - |
| w99-09-06 | A secondary window may have a What's This? title bar button for context help. | adapt | A help link or an info tooltip beside the control; no title bar button. | tooltip, popover-dialog |
| w99-09-07 | Keep a secondary window smaller than its primary window and no larger than 263 x 263 dialog units. | adapt | Dialog width comes from a size token (narrow, default, wide) well inside the 1440 px page; a dialog never fills the page. | popover-dialog, layout |
| w99-09-08 | Recommended property sheet sizes are 252 x 218, 227 x 215 and 212 x 188 dialog units. | adapt | Three dialog size tokens for sheet-like dialogs; pixel values are set in the tokens file, not taken from dialog units. | popover-dialog, spacing |
| w99-09-09 | Dialog units are the device-independent layout unit based on the system font. | leave | outside the desktop-only scope: dialog units belong to the Windows system font; this system lays out in pixels from the spacing tokens. | - |
| w99-09-10 | Spend design time on secondary window layout; consistency and aesthetics aid readability. | adopt | | popover-dialog, layout |
| w99-09-11 | A modeless secondary window lets the user work in it or the primary window and suits repeated actions. | adopt | | popover-dialog |
| w99-09-12 | A modal secondary window must be finished and closed before any other interaction; it is modal only for its primary window. | adopt | | popover-dialog |
| w99-09-13 | Use modal windows only when more information is needed to finish a command or when interaction must be blocked until a condition is met. | adopt | Matches the modality guidance in reference/apple-foundations/modality.md. | popover-dialog |
| w99-09-14 | A dependent secondary window opens only from its primary window, closes when it closes and hides when it is hidden or minimised. | adopt | | popover-dialog |
| w99-09-15 | An independent secondary window opens without a primary window and closes regardless of other windows. | leave | outside the desktop-only scope: independent windows are operating-system shell windows; every layer here belongs to a page. | - |
| w99-09-16 | Alt+F6 switches between a modeless secondary window and its primary window; a shortcut key that opens a window activates it when open; Alt+Tab reaches independent windows. | leave | outside the desktop-only scope: operating-system window switching. | - |
| w99-09-17 | Activating a primary window raises its dependent windows in order; activating a dependent window raises its primary and peers. | adopt | | popover-dialog |
| w99-09-18 | An activated secondary window goes to the top of its peers; a dependent window is always above its primary window. | adopt | | popover-dialog, elevation |
| w99-09-19 | A topmost (always on top) secondary window is for palette windows only, with an Always on Top setting. | leave | outside the desktop-only scope: floating palette windows. | - |
| w99-09-20 | A topmost secondary window does not cover another application's windows unless it applies to them. | leave | outside the desktop-only scope: windows of several applications. | - |
| w99-09-21 | Set a secondary window's content from the context of the command; property sheets show the selection's values. | adopt | | popover-dialog, form |
| w99-09-22 | Show a secondary window in the state the user last left it (folder in an Open dialog, last tab); check settings suit the display. | adopt | | popover-dialog, tabs |
| w99-09-23 | A task that needs a fixed sequence (wizard, record entry) opens in a fixed state, with the first field first. | adopt | | form, popover-dialog |
| w99-09-24 | Avoid making a secondary window resizable unless it helps (re-arranging, showing more); if resizable, adjust all elements. | adopt | | popover-dialog, layout |
| w99-09-25 | An unfold button, labelled with », expands the window to show more options and may refold it. | adapt | A button "More options" that expands the dialog in place; its label changes to "Fewer options"; no » glyph and no chevron. | popover-dialog, button |
| w99-09-26 | A command button can open another secondary window: close the first if independent; keep it behind a dependent one offset to the lower right if it supplies a field. | adapt | A dialog never opens another dialog; use an inline step or a popover from the field. | popover-dialog |
| w99-09-27 | Limit cascading windows to one sublevel. | adopt | | popover-dialog |
| w99-09-28 | Open a secondary window where it is easy to reach and fully visible; centre it horizontally in the primary window just below the title bar, menu bar and docked toolbars; reuse the user's moved place. | adapt | Centre horizontally in the page, below the top bar; no remembered drag position. | popover-dialog, layout |
| w99-09-29 | On several monitors show a secondary window on its primary window's monitor. | leave | outside the desktop-only scope: multi-monitor placement. | - |
| w99-09-30 | Enter activates the default command button, marked by a bold outline. | adapt | The primary button is the accent fill; Enter presses it. | button, popover-dialog |
| w99-09-31 | The default button is the most likely action; never an irreversible or destructive one (not Replace All). | adopt | | button, popover-dialog |
| w99-09-32 | The default button follows focus onto another command button temporarily and returns when focus leaves to a non-button. | adapt | The primary button stays primary; a focused secondary button shows the focus ring only. | button, interaction |
| w99-09-33 | A window may have no default button when none fits or Enter is needed in a control (new line in multi-line text). | adopt | | button, popover-dialog |
| w99-09-34 | Optionally, double-click on an option button or single-selection list sets the option and runs the default button. | leave | outside the desktop-only scope: double-click shortcuts on controls are not used in the guide's patterns. | - |
| w99-09-35 | Mouse navigation: click the field or control; a click on a button also activates it. | adopt | | interaction |
| w99-09-36 | Tab and Shift+Tab move to the next and previous control in reading order, with the main control at upper left. | adopt | | interaction, accessibility |
| w99-09-37 | A label without a control moves focus to the associated control; order controls logically through groups; transaction buttons come last. | adopt | | form, accessibility |
| w99-09-38 | Tab enters an option group at the set option, not between options; check boxes each get a Tab stop; combo controls count as one stop. | adopt | | checkbox-radio, accessibility |
| w99-09-39 | Arrow keys may also move between controls; always between option buttons and within list boxes. | adapt | Arrows inside radio groups, lists and tab rows; Tab between other controls. | interaction, accessibility |
| w99-09-40 | Access keys (Alt plus the label letter) reach controls; unmodified letters navigate when the focused control does not use them for input. | adapt | Optional underlined access letters; plain letters are never navigation in this system. | accessibility, form |
| w99-09-41 | An access key has the same effect as a click; shared access keys move focus to the next match without activating. | adapt | Access letters, where used, are unique per dialog. | accessibility |
| w99-09-42 | An access key may move focus to a control and then return it to the original control. | adopt | | interaction, accessibility |
| w99-09-43 | No access keys on OK and Cancel; Enter and Esc serve them; Enter goes to the default button if there is one. | adopt | | button, popover-dialog |
| w99-09-44 | Use a hyperlink in a secondary window only for supplemental information, never in place of OK and Cancel or other actions. | adopt | | link, popover-dialog |
| w99-09-45 | Build links with system link colours and the hand pointer. | adapt | The link token colour with an underline; the pointer is the standard link pointer. | link, colour |
| w99-09-46 | Say what a link will do or why to click it; avoid "click here". | adopt | | link, writing |
| w99-09-47 | Validate input as near the point of entry as possible, by refusing the input or giving sound and visual feedback; never require valid data before leaving a control. | adapt | Inline message under the field when the user leaves it; no sounds; no block on leaving. | form, inline-message |
| w99-09-48 | Reduce invalid input by limiting choices (check boxes, option buttons, lists) and presetting defaults. | adopt | | form |
| w99-09-49 | If entry-time validation is not possible, validate on leaving the control, then on commit or close, leaving the window open with a message and moving focus to the bad control. | adopt | | form, inline-message |
| w99-09-50 | A property sheet is a modeless secondary window for the user-accessible properties of an object, opened by Properties or Alt+Enter. | adapt | A properties panel or dialog opened from the Properties command; Alt+Enter optional. | panel, popover-dialog |
| w99-09-51 | Property sheet title: object name plus "Properties", truncated with an ellipsis; the type name if unnamed; the type name or "Selection" for several objects. | adapt | Sentence case: "Report properties"; "Selection properties" for mixed types. | popover-dialog, writing |
| w99-09-52 | Group many properties as tabbed pages of peer-related sets. | adopt | | tabs, form |
| w99-09-53 | Reach context or hierarchical properties through a drop-down that switches between groups of tabbed pages; never use multiple rows of tabs. | adopt | | tabs, select |
| w99-09-54 | Make property values transferable by Copy and Paste or drag. | adopt | | form, interaction |
| w99-09-55 | Property sheet buttons: OK applies and closes, Apply applies and leaves open, Cancel discards pending changes and closes; Reset is optional. | adapt | Save and Cancel for a form panel; Apply only where a live preview helps. | button, form |
| w99-09-56 | A button on a page applies to that page; a button outside the pages applies to the whole window. | adopt | | form, popover-dialog |
| w99-09-57 | Place OK, Cancel and Apply outside the pages; page switches do not apply changes; one click on OK or Apply applies all pages. | adopt | | form, tabs |
| w99-09-58 | Avoid a Help button in a property sheet; provide context Help for each control. | adopt | | form, tooltip |
| w99-09-59 | If groups apply page by page, put the buttons on each page in the same place and apply or ask on switching. | adopt | | form, tabs |
| w99-09-60 | A sample can show how a changed property affects the object, using part of the real object where possible. | adopt | | form, panel |
| w99-09-61 | Closing a property sheet follows the object-close convention, not Cancel; with pending changes ask to apply or discard (Yes, No, Cancel). | adapt | Buttons named Apply changes, Discard changes and Keep editing instead of Yes, No, Cancel. | popover-dialog, messages |
| w99-09-62 | A property inspector is a dynamic viewer following the current selection, unlike a property sheet which stays on its object. | adopt | | panel |
| w99-09-63 | Build an inspector as a palette window or toolbar, ideally configurable as a docked toolbar; its first control can switch the inspected object. | adapt | A side panel docked in the app shell, with an object selector at the top. | panel, app-shell |
| w99-09-64 | An inspector's title follows the property sheet conventions. | adopt | | panel, writing |
| w99-09-65 | An inspector applies each change to the selection at once. | adopt | | panel, form |
| w99-09-66 | Use an inspector for common properties and a sheet for the full set; several inspectors per object type; allow locking an inspector to one object. | adopt | | panel |
| w99-09-67 | One sheet or inspector shows a multiple selection, with differing values in the mixed-value appearance; individual objects may open separate sheets. | adopt | | panel, checkbox-radio |
| w99-09-68 | Add a list box or drop-down to switch between the objects of a multiple selection. | adopt | | panel, select |
| w99-09-69 | A heterogeneous selection shows the intersection of properties, or the shared type's properties if the container treats the items as one type. | adopt | | panel |
| w99-09-70 | A group is not a multiple selection: show the group object's own properties. | adopt | | panel |
| w99-09-71 | A dialog box gets information needed to complete a command or task. | adopt | | popover-dialog |
| w99-09-72 | A dialog title is the name of the command that opened it, in book title case, with no ellipsis and without the menu title unless needed (Print, not File Print...; Insert Object). | adapt | Sentence case: "Print", "Insert object"; no ellipsis. | popover-dialog, writing |
| w99-09-73 | A dialog usually has OK and Cancel: OK applies and closes, Cancel ignores changes; OK is the default on opening. | adapt | The primary button names its action ("Save", "Delete"); Cancel stays; the primary is the default. | button, popover-dialog |
| w99-09-74 | Other dialog buttons are labelled concisely for their purpose and follow the command button rules. | adopt | | button, writing |
| w99-09-75 | Orient dialog controls in reading order, with the primary field near the upper left; the same inside groups. | adopt | | form, layout |
| w99-09-76 | Put the major buttons stacked along the upper right or in a row across the bottom, with the most important first and OK and Cancel together. | leave | Apple says otherwise: reference/apple-desktop/2009-panels-and-dialogs.md: the action button is the rightmost button; the guide puts the primary last in a bottom row at the right. | button, popover-dialog |
| w99-09-77 | Other button arrangements need a compelling reason (compass layout); a button for another control sits next to it and is not the default. | adopt | | button, form |
| w99-09-78 | Use the system's common dialog interfaces where they fit, extending them at the toolbar, the right side or the bottom. | leave | outside the desktop-only scope: operating-system common dialogs; a web page draws its own file, print and colour pickers. | - |
| w99-09-79 | Custom versions of common dialogs follow the common dialog's function and look (a font sheet like the Font dialog). | adopt | | popover-dialog |
| w99-09-80 | The Open dialog browses files and the network, with a Look in list, a places bar, File name, Files of type, Open and Cancel; used for Open and Browse. | adapt | A file picker dialog with a path bar, a places list, a name field, a type filter, Open and Cancel. | popover-dialog, data-table |
| w99-09-81 | The Open dialog title reflects the command that shows it. | adopt | | popover-dialog |
| w99-09-82 | The system dialog handles long names, drag and drop, shortcut menus and extension display for registered types. | leave | outside the desktop-only scope: operating-system file dialog behaviour. | - |
| w99-09-83 | Open a file by selecting it or typing its name and choosing Open, the file's menu Open, or double-click; Cancel closes without opening. | adopt | | popover-dialog, interaction |
| w99-09-84 | Opening a shortcut icon opens the target file and shows the target's name in the title. | leave | outside the desktop-only scope: file shortcuts of the operating system. | - |
| w99-09-85 | The file list reflects the current path and the type filter and includes matching shortcut icons. | adopt | | data-table |
| w99-09-86 | Look in shows the current directory and its hierarchy and lets the user go up; tool buttons and a places list give quick access. | adapt | A breadcrumb path bar; each crumb is a link; a places list in the side panel. | nav-bar, popover-dialog |
| w99-09-87 | Set the default Open directory by context: the file's own place, or My Documents or the application's subfolder. | adapt | Default to the user's documents place or the application's own folder. | popover-dialog |
| w99-09-88 | The path changes by Look in, folder selection, places list or typing a path; Cancel leaves it unchanged; the last path is kept between openings, per instance. | adopt | | popover-dialog |
| w99-09-89 | The File name box accepts URLs and FTP paths and keeps a history of recent names. | adapt | A name field with a recent list; paths and URLs where the app supports them. | text-field, popover-dialog |
| w99-09-90 | An optional thumbnail view shows common file types; add a thumbnail extractor for your own type. | adapt | A thumbnail view in the file list for image files; the app supplies the thumbnails. | images, data-table |
| w99-09-91 | The application sets the default Files of type filter; the user can change it by choosing a type or typing a filter such as *.txt; an unsupported type shows the mixed appearance. | adopt | | select, popover-dialog |
| w99-09-92 | List the supported file types by their registered type names and offer an All Files entry. | adopt | Entry reads "All files". | select, writing |
| w99-09-93 | A typed Open name without an extension uses the default or chosen extension; if nothing matches, it tries the same name with any extension and warns if several match. | leave | outside the desktop-only scope: Win32 file name resolution in the system dialog. | - |
| w99-09-94 | A typed Open name with an extension is checked against registered and listed types before falling back to the default type or filter. | leave | outside the desktop-only scope: Win32 file name resolution in the system dialog. | - |
| w99-09-95 | A name in double quotation marks is taken exactly with no extension added. | leave | outside the desktop-only scope: Win32 file name resolution in the system dialog. | - |
| w99-09-96 | A missing file or invalid characters give a message box that tells the user to check the name and path. | adapt | An inline message under the name field instead of a message box. | inline-message, form |
| w99-09-97 | The Open dialog matches names only; the application validates the file format and tells the user. | adopt | | popover-dialog, messages |
| w99-09-98 | The Save As dialog saves with a chosen name, location, type and format; provided by applications that create several user files. | adopt | | popover-dialog |
| w99-09-99 | Show Save As on Save As, Export File and similar commands, and on Save when the file has no confirmed name; title it for the command. | adopt | | popover-dialog |
| w99-09-100 | Save As works like Open, but Save as type sets the saved type and filters the list. | adopt | | popover-dialog, select |
| w99-09-101 | Save under the name in File name, preset to the current name or a proposed one (type name plus number, or the first sentence, subject or title). | adopt | | popover-dialog, text-field |
| w99-09-102 | Save in shows the immediate container; an existing file saves in its original place; a new file goes to the default path or the user's choice. | adopt | | popover-dialog |
| w99-09-103 | Cancel saves nothing and restores the original path. | adopt | | popover-dialog |
| w99-09-104 | List supported types in Save as type with a format description when needed, in the form Type name [format description]. | adopt | | select, popover-dialog |
| w99-09-105 | Preserve the creation date when saving through a temporary file and rename. | leave | outside the desktop-only scope: operating-system file management. | - |
| w99-09-106 | The Save As name rules (no extension, extension, quoted, invalid characters, missing path) and the nine-row table of typed names. | leave | outside the desktop-only scope: Win32 file name handling in the system dialog; the table is reproduced above for reference. | - |
| w99-09-107 | Browse for Folder selects a destination folder (Move To, Copy To), can set a default folder, and may offer New Folder. | adopt | | popover-dialog, nav-item |
| w99-09-108 | Do not use Browse for Folder for general browsing since it does not show folder contents. | adopt | | popover-dialog |
| w99-09-109 | Find and Replace dialogs have Find what, Replace with, Match whole word only, Match case, and Cancel (other button labels OCR unclear, PDF page 257). | adopt | Modeless, so repeated finds do not close it. | popover-dialog, text-field |
| w99-09-110 | The Print dialog chooses the printer, page range, number of copies and collation, with printer properties, Find Printer and Print to file. | adopt | | popover-dialog, form |
| w99-09-111 | The Page Setup dialog sets paper size and source, orientation and margins, with a Printer button to the supplemental printer dialog. | adopt | | popover-dialog, form |
| w99-09-112 | Page orientation belongs to the page and normally overrides the printer's for that page or document. | adopt | | form |
| w99-09-113 | The Font dialog shows fonts and sizes (filtered by the application), effects, colour, script and a sample. | adopt | | popover-dialog, typography |
| w99-09-114 | The Color dialog shows basic colours and custom colours, opens small and expands to define more (Hue, Sat, Lum, Red, Green, Blue, Add to Custom Colors). | adapt | A colour popover with a palette of swatches, a hex field and a hue and lightness slider; swatches carry names, not colour alone. | popover-dialog, colour |
| w99-09-115 | The number of basic colours depends on the display driver. | leave | outside the desktop-only scope: display driver colour depth. | - |
| w99-09-116 | A palette window is a modeless secondary window of controls with a shorter title bar and only a Close button. | adapt | A floating tool panel; the app shell fixes panels, so use a docked panel. | panel, app-shell |
| w99-09-117 | A palette title is the command name or toolbar name in book title case. | adopt | Sentence case. | panel, writing |
| w99-09-118 | Palettes may be fixed or sizable, shown by a size pointer and a Size command; keep size and position for restoring. | adapt | Panels resize by their divider handle; size is remembered. | panel, layout |
| w99-09-119 | A palette's shortcut menu holds Close, Move, Size, Always on Top and Properties; Always on Top keeps it above its window set. | leave | outside the desktop-only scope: floating palette windows and window menus. | - |
| w99-09-120 | A palette's Properties command edits window properties or customises its content. | adapt | A "Customise" button in the panel header. | panel, popover-dialog |
| w99-09-121 | Good messages matter; avoid the situation that needs one, for example by checking disk space and disabling the command with a tip or status message saying why. | adopt | | messages, inline-message |
| w99-09-122 | A message box title names the source: the document name (optionally with the application) or the application name. | adapt | The dialog heading states the situation; the source is the page or object context. | messages, popover-dialog |
| w99-09-123 | Never use "warning", "caution" or "error" as a message title; use book title case. | adopt | Sentence case. | messages, writing |
| w99-09-124 | Message symbols mark Information (acknowledge with OK), Warning (needs a decision, possibly destructive) and Critical (serious, needs correction). | adapt | Status types always carry an icon, a word and a colour: Information, Warning, Critical; colour is never the only cue. | messages, status-label, accessibility |
| w99-09-125 | Do not use the question mark message symbol. | adopt | | messages, icons |
| w99-09-126 | Custom graphics or animation in message boxes are rare; do not replace the standard symbols. | adopt | | messages, icons |
| w99-09-127 | Show a message box only when the application window is active; otherwise alert via the taskbar button and show it after activation. | leave | outside the desktop-only scope: taskbar alerts. | - |
| w99-09-128 | Show one message box per condition; a sequence of boxes confuses users. | adopt | | messages |
| w99-09-129 | A progress message box disappears on completion and has a Stop button. | adapt | A progress message in a toast or panel with a Cancel button that restores state; Stop only where state cannot be restored. | progress, messages |
| w99-09-130 | A start-up window with product name and copyright may close by itself; for non-critical messages only, with another way to reach the information (About). | adapt | A splash is not used; About is a menu command. | messages |
| w99-09-131 | Message boxes usually hold only command buttons; the default is the most frequent or least destructive option. | adopt | | messages, button |
| w99-09-132 | A message needing only acknowledgment gets OK (and optionally Help); a choice gets one button per option; OK and Cancel only to continue or stop; Yes and No for how to continue. | adapt | Buttons name their actions ("Save", "Delete", "Keep editing"); Yes and No only if unambiguous. | messages, button |
| w99-09-133 | If Yes and No are ambiguous, label buttons with specific actions (Save, Delete). | adopt | | button, messages |
| w99-09-134 | A message button may correct the cause (open another window) with a clear label. | adopt | | messages, button |
| w99-09-135 | Cancel restores the state of the started task; if it cannot, label the button Stop. | adopt | | button, messages |
| w99-09-136 | When the user might also cancel the whole process, add a Cancel button, clearly labelled. | adopt | | messages, button |
| w99-09-137 | Enable the title bar Close box only when the message has a Cancel button. | adapt | The close control of a message dialog acts as Cancel, and only when a Cancel button exists. | messages, popover-dialog |
| w99-09-138 | A Help button is optional so message text can stay short. | adapt | A "Learn more" link in the message. | messages, link |
| w99-09-139 | Message text is clear and concise, with no jargon or system detail, at most two or three lines. | adopt | | messages, writing |
| w99-09-140 | Use complete sentences with ending punctuation. | adopt | | messages, writing |
| w99-09-141 | Avoid contractions, especially in technical messages. | adapt | Contractions are allowed in friendly copy; keep technical messages formal, per the writing page. | writing |
| w99-09-142 | State the problem, its likely cause if known, and what the user can do. | adopt | | messages, writing |
| w99-09-143 | Make messages specific; no more than two or three conditions in one; one message per cause. | adopt | | messages, writing |
| w99-09-144 | Offer the solution as an option in the message (a Yes or No question that fixes it). | adopt | | messages, writing |
| w99-09-145 | Avoid multi-step solutions; give general instructions or a Help topic; present steps in order. | adopt | | messages, writing |
| w99-09-146 | Give only the background needed; enough for a support person to diagnose; link to more. | adopt | | messages, writing |
| w99-09-147 | Replace general system messages with specific ones. | adopt | | messages, writing |
| w99-09-148 | A message identification number may go at the end of the text, never in the title. | adopt | | messages, writing |
| w99-09-149 | Avoid support or country-specific information that may not be available to all users. | adopt | | messages, writing |
| w99-09-150 | Use confirmation messages ("Are you sure you want to...") sparingly; describe the effect instead. | adopt | | messages, writing |
| w99-09-151 | Use terminology the audience understands and avoid unneeded technical terms. | adopt | | writing, messages |
| w99-09-152 | Use one phrase for the same situation (the nine "memory" variants collapse to one). | adopt | | writing, messages |
| w99-09-153 | The sample messages for not enough memory, not enough disk space, file not found and re-running setup are templates to adapt. | adapt | Reword in the guide's voice; keep problem, cause and next step. | messages, writing |
| w99-09-154 | Avoid "please" except when asking the user to wait, to retype required information, or when otherwise inconvenienced. | adopt | | writing |
| w99-09-155 | Avoid phrasing that blames the user and avoid the word "error". | adopt | | writing, messages |
| w99-09-156 | Do not anthropomorphise programs or hardware. | adopt | | writing |
| w99-09-157 | Pop-up windows show more information when an abbreviated form is the main display, and carry context-sensitive Help. | adopt | | tooltip, popover-dialog |
| w99-09-158 | Pointing opens a pop-up after a time-out; the system handles standard ToolTip time-outs. | adapt | Use the tooltip delay token for hover pop-ups. | tooltip, motion |
| w99-09-159 | A click-opened pop-up changes the pointer to show it exists; Space opens and closes it from the keyboard. | adapt | The trigger shows the standard link or button hover state; Space or Enter opens and Esc closes. | popover-dialog, accessibility |
