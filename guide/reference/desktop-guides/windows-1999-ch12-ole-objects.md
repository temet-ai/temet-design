---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: "Microsoft Windows User Experience: Chapter 12 Working with OLE Embedded and Linked Objects"
document: windows-1999
chapters:
  - Chapter 12 Working with OLE Embedded and Linked Objects
source: https://aresluna.org/ui-style-guides/Windows/Windows%20User%20Experience%20%E2%80%93%C2%A0Official%20Guidelines%20for%20User%20Interface%20Developers%20and%20Designers%20(1999).pdf
pages: PDF pages 340-391 (printed pages 318-369)
read: in full
---

# Chapter 12 Working with OLE Embedded and Linked Objects (Windows 1999)

## What it covers
How a container document shows and edits objects that come from other applications. An embedded object keeps its own editing abilities and has no tie to its source; a linked object shows data from a source, so a change in either place shows in the other. The chapter covers creating objects (paste, Paste Special, drag, Insert Object), displaying and selecting them, activating them (outside-in and inside-out), editing in place and in a separate window, merging menus, keys and toolbars, link behaviour, properties, type conversion, handles and messages. The interaction rules apply to any container; the registry and OLE programming details do not.

## Principles
- As data becomes the focus of interface design, content, not the managing application, holds the user's attention; data is not limited to its native editing window.
- The model for interaction is the same at every level of nesting.
- The object in an opened window is always the same object as the one in the container.
- A container always decides how far an object's interface blends with its own, whatever the object prefers.
- A container activates objects of the same type consistently; unpredictability hurts usability.
- Edits to an active object become part of the container at once and automatically, like edits to native data.
- Show only the interface of the active object and the top-level container; intervening parents are not shown as active.
- Replace tool sets as whole sets, not control by control.
- Linked objects are powerful and dangerous: a change to the source shows in every document that links to it.

## Rules and values
### The Interaction Model
- Data can be moved to other containers and still be displayed and edited in the container's window. Compound documents are the common example (Figure 12.1: A compound document, a review with text, a spreadsheet table, a sound recording and pictures).
- Embedded objects keep their native, full-featured editing and operating abilities when moved or copied into another container.
- A linked object represents or gives access to another object stored elsewhere in the same or a different container.
- Embedded data has no association with its source: changes in either are not reflected in the other. Linked data is shown from the source, so a change in either place propagates to the other.
- Containers generally support nesting to any level (a chart in a worksheet in a word-processing document). The interaction model is consistent at each level.

### Creating Embedded and Linked Objects
- Objects result from transferring existing objects or from creating new objects of a type directly in the container.

#### Transferring Objects
- Transfer follows basic command and direct manipulation methods (Chapter 6).

##### The Paste Command
- Paste normally inserts an embedded object. If the container can handle the object's native format it may embed it as native data, transform it to a form it supports, or transfer only salient aspects such as properties.
- Use the form of the Paste command to tell the user how the object will be incorporated:
  - If the container can embed the object, add the object's file name as a suffix to Paste.
  - If the object is only part of a file, use the short type name: "Paste Worksheet", "Paste Recording" (Figure 12.2: The Paste command with short type name, on an Edit menu listing Inverse, Zoom In, Cut, Copy, Delete, Properties).
  - If Paste has no name, the data is pasted as native information.

##### The Paste Special Command
- Include Paste Special so the user chooses native data, embedded object or linked object. Its dialog (Figure 12.3) has a Source line, a list box "As:" of possible formats, Paste and Paste link radio buttons, a Display as icon check box, OK and Cancel, and a Result text with a picture.
- In the format list, put the object's full type name first, then other appropriate native forms.
- When a linked object was cut or copied, precede its type with "Linked" ("Linked Microsoft Excel Worksheet"), because it inserts a link to the original.
- For native formats, begin with the destination application's name and use the destination's own menu terms.
- The initially selected format equals the default of the Paste command (Paste Object File Name or Paste Short Type Name).
- Paste link supports creating a linked object (Figure 12.4: The Paste Special dialog box with the Paste link option set).
- Display as icon shows an embedded or linked object as an icon. Text and pictures at the bottom describe the result:

| Function | Resulting text |
|---|---|
| Paste as an embedded object | "Inserts the contents of the Clipboard into your document so that you can activate it using Company Name ApplicationName." |
| Paste as an embedded object, shown as an icon | "Inserts the contents of the Clipboard so that it appears as an icon into your document so that you can activate it using Company-Name ApplicationName. It will be displayed as an icon." |
| Paste as native data | "Inserts the contents of the Clipboard into your document as Native Type Name. [Optional additional Help sentence.]" |
| Paste as a linked object | "Inserts a picture of the contents of the Clipboard into your document. The picture is linked to the source file so that changes to the file will be reflected in your document." |
| Paste as a linked object (shortcut icon) | "Inserts a shortcut icon into your document so that it appears as a shortcut which represents the contents of the Clipboard. The shortcut created is linked to the source file so that changes to the file will be reflected in your document." |
| Paste as linked native data | "Inserts the contents of the Clipboard into your document as Native Type Name. A link is created to the source file so that changes to the source file will be reflected in your document." |

##### The Paste Link, Paste Shortcut, and Create Shortcut Commands
- If linking is common, add a Paste Link command for a linked object or linked native data. For a linked object the command includes the object name preceded by "to": "Paste Link to Latest Sales". Without the name it implies linked native data.
- A Paste Shortcut command makes a linked object appear as a shortcut icon. A Create Shortcut command makes a shortcut icon in the container. Use both in containers where icons are common.

##### Direct Manipulation
- Also support drag and drop to create embedded or linked objects. The container interprets the drop from the source's type and format and its own context (type, default transfer operation). Dragging spreadsheet cells into a word processor can make an embedded table; dragging within the spreadsheet only moves the data. The drop target can also decide whether the result is a link.
- In a nondefault drag-and-drop (secondary button) the container shows a shortcut menu at the end of the drag with transfer commands in different formats or presentations. Figure 12.5: A container with different link options, a menu with Move Here, Copy Here, Link Here, Link Cell Here, Create Shortcut Here, Cancel.
  - Link Here gives a native data link.
  - Link Short Type Name Here gives a linked object shown as content.
  - Create Shortcut Here gives a linked object shown as an icon.
  - The choices depend on what the container supports.
- The default appearance depends on the destination. For most documents the default command presents the object as data or content, not as an icon. Create Shortcut Here shows an icon. If the object cannot be shown as content (no OLE), always show an icon.

##### Transfer of Data to the Desktop
- If the application supports the transfer protocol, the user can move selected data in a file to the desktop or a folder. Move or copy (Cut, Copy, Paste, or direct manipulation) gives a file icon called a scrap. A link gives a shortcut icon for data in a document.
- When a scrap goes into a container your application supports, integrate it as if from its original source (cells from a spreadsheet to the desktop to a word processor are incorporated as if transferred directly; back into the spreadsheet they integrate as cells moved within it). Internal transfers of native data normally reposition rather than transform it.

#### Inserting New Objects
##### The Insert Object Command
- Put an Insert Object command on the menu that holds commands for creating or importing new objects (an Insert menu); if there is none, use the Edit menu. It opens the Insert Object dialog (Figure 12.6) to create objects by object type or from an existing file.
- The dialog has Create new and Create from file radio buttons, an Object type list, a Display as icon check box, OK, Cancel and a Result description. The type list holds registered object types. Choosing a type and OK creates and embeds an object of that type.
- Create from file and Link give the same result as directly copying or linking the file. With Create from file the Object type list is replaced by a File text box and a Browse button (Figure 12.7); ignore the earlier type selection.
- The text box starts with the current folder, which the user can edit. Browse opens an Open dialog. The file's type decides the object's type.
- The Link check box creates a link to the file; it appears only with Create from file, so linked objects can be created only from existing files.
- Display as icon sets whether the object shows as an icon, shown below the check box. A linked object shown as an icon is equivalent to a shortcut icon and carries the link symbol over the icon.
- A non-OLE file can be inserted only as an icon, as a package (an encapsulation of a file). Packages support limited editing and viewing; support OLE for all your object types so they do not become packages.
- Descriptive text at the bottom of the dialog:

| Function | Resulting text |
|---|---|
| Create a new embedded object from the selected type | "Inserts a new Type Name into your document." |
| ... and display as icon | "Inserts a new Type Name into your document as an icon." |
| Create a new embedded object from a selected file | "Inserts the contents of the file as an object into your document so that you can activate it using the application that created it." |
| ... from a selected file (copies the file) and display as icon | "Inserts the contents of the file as an object into your document so that you can activate it using the application that created it. It will be displayed as an icon." |
| Create a linked object linked to a selected file | "Inserts a picture of the file contents into your document. The picture will be linked to the file so that changes to the file will be reflected in your document." |
| Create a linked object and display as shortcut icon | "Inserts a shortcut icon into your document that represents the file. The shortcut icon will be linked to the original file, so that you can quickly open the original from inside your document." |

- Use the current selection to decide the format of the new object and the effect of inserting (a graph inserted with a table selected can use the selected data). For predictable insertion:
  - If the inserted object is not based on the selection, follow the Paste conventions: in text or list contexts the selection is the insertion point, so replace the active selection; in unordered or Z-ordered contexts, add the object and use the destination's context to place it.
  - If the new object is automatically linked to the selection (a graph from selected table data), insert it in addition to the selection and make the inserted object the new selection.
- After inserting an embedded object, activate it for editing. After inserting a linked object, do not activate it.

##### Other Techniques for Inserting Objects
- Insert Object covers all registered objects. Add commands for common types as extra menu commands, toolbar buttons or other controls that do the same more efficiently. Figure 12.8: Using toolbar buttons to create new objects, an "Insert drawing" button (new blank drawing) and an "Insert graph" button (graph from the selected table).

### Displaying Objects
- The container controls whether an object shows as content or as an icon; the object draws itself in the area it supplies. In content presentation it can look like native content (Figure 12.9: A compound document containing objects, with a linked object and an embedded object labelled).
- A Show Objects command lets users see embedded and linked objects without interacting: draw a solid one-pixel-wide border, in the window text colour, around embedded objects, and a dotted border around linked objects (Figure 12.10: Using borders to identify objects).
- If the container cannot guarantee a linked object is current (failed automatic update, or manual link), draw a dotted border in the system grayed-text colour to show it may be out of date.
- Draw the border around first-level objects only, not nested ones.
- If these borders do not distinguish the kinds, add distinctions that differ clearly from any standard visual state and distinguish embedded from linked.
- When the user creates an object with Display as icon, show the icon of the original object type (not the destination), unless the user changes it. For a link include the shortcut graphic with the icon. If no icon is registered, use the system-generated icon.
- An icon has a label. For an embedded object use, in order of availability: the object's name if it has a readable one (a file name without extension); the registered short type name (Picture, Worksheet); the registered full type name (a bitmap image, a Microsoft Excel Worksheet); "Document" if none of these exist.
- For a linked object shown as an icon, label it with the source file name as in the file system, preceded by "Shortcut to" ("Shortcut to Annual Report"), without the path. Avoid the extension unless the user chose to display extensions or the type is not registered.
- For a link to part of a document, label the same way. Because several links may point to different parts of one file, you may append a part of the end of the link path (moniker): everything from the end up to the last or next-to-last link path delimiter. Use "!" for a data range. Use only valid file name characters so the name works if the shortcut goes to a folder or desktop.

### Selecting Objects
- A linked or embedded object supports the same keyboard and mouse selection techniques and appearance as native objects. The container supplies the selected appearance. Figure 12.11: A linked object as part of a multiple selection.
- When just the object is selected, show an appropriate selection appearance; for content view, show handles (Figure 12.12: An individually selected linked object, with handles and the shortcut graphic indicating a link).
- For a linked object, overlay the lower left corner of the content view with the shortcut graphic. If the window has a status bar that shows messages, show a description of how to activate the object.
- An object shown as an icon uses the same selection appearance as icons in folders and on the desktop (Figure 12.13: A selected object displayed as an icon).

### Accessing Commands for Selected Objects
- The container always shows the commands that can apply to its objects. When an embedded or linked object is selected as part of a selection of native data, enable the commands that apply to the whole selection. When only the object is selected, enable only commands that apply to the object.
- The container gets these commands from the registry and shows them in the object's menus. With a menu bar, put the selected object's commands on a submenu of the Edit menu or a separate menu on the menu bar, named with the object's name. If the short type name is used, add the word "Object" ("Worksheet Object"). For a linked object use the short type name preceded by "Linked" ("Linked Worksheet Object"). Figure 12.14: Drop-down menus for selected object, the Edit menu with Links, "Worksheet Object" and "Linked Worksheet Object" submenus holding Edit, Open, Properties.
- The first letter of "Object" (or its localised form) is the access character. With no object selected show the command as just "Object", disabled.
- Resizing with handles: scale the presentation, because no other operation such as cropping can be applied.
- Also provide a shortcut menu for a selected object (Figure 12.15: The shortcut menu for an embedded picture, with Cut, Copy, Paste, Delete, Properties and the object's commands). It shows on a secondary-button click on the object, or on selecting and pressing shift+F10 or the Application key.
- The shortcut menu holds commands for the object as a whole: transfer commands and the object's registered commands. Show registered commands as individual items, not a cascade. The object's name or the word "Object" need not appear in the item text.
- Both the drop-down and shortcut menus include Properties. Add state-dependent commands (disable Rewind when the media is already rewound).
- If the object's type is not registered, still supply commands that apply to it as content: transfer, alignment, Edit and Properties. Clicking Edit shows the system message box, from which the user opens the File Types dialog to choose an application or convert the type.

### Activating Objects
- Selecting gives access to commands for the whole object; it does not allow editing the content. The object must be activated for that. Two models: outside-in and inside-out.

#### Outside-in Activation
- The user must choose an explicit activation command (Edit, Play, usually the object's default command). Clicking or other selection on an already selected object just reselects it. Shortcuts such as double-click or a shortcut key can activate.
- Most containers use this model: it makes selection easy and lowers the risk of activating an object whose code may take long to load and close.
- Show the standard pointer (northwest arrow) over a selected but inactive outside-in object, showing it acts as one opaque object. After activation the object's application shows the pointer for its content. Use the registry to find the activation command.

#### Inside-out Activation
- The object is activated as the pointer moves over it; interaction is direct and the object looks like native data. Use for objects that benefit from direct interaction or where activation barely affects performance or resources.
- It needs closer cooperation: when a selection begins inside an inside-out object the container must clear its own selection. The object controls the pointer over its extent and reacts at once to input. To select the object as a whole the user selects its border or another handle supplied by the object or container (for example region selection in the container).

#### Container Control of Activation
- The container decides how to activate its objects, whatever the object registers: it either lets inside-out objects handle events directly or activates them only on explicit action. Pick an activation style suited to the container's use and its own native style.
- A container must activate content objects of the same type consistently.

### Visual Editing of Embedded Objects
- Editing an object's content in place is visual editing.
- Unless both container and object support inside-out activation, the user selects the object and chooses Edit from a drop-down or shortcut menu. Shortcuts: make Edit the default so double-click activates; the enter key can also activate.
- On activation the object's interface blends into the container's. The object can show frame adornments (row or column headers, handles, scroll bars) outside its boundary, temporarily covering neighbouring material. It can change menus (from adding items to replacing whole drop-down menus), and add toolbars, status bars, palette windows and shortcut menus for selected content.
- The container decides how far the interface blends, and can suppress the object's own interface when it provides its own. Figure 12.16: An embedded worksheet activated for visual editing, with the worksheet's column headings and formula bar in the document window.
- On activation avoid changing the view and position of the rest of the window content. Scrolling to keep content in place can disturb focus, because the active object shifts down for a toolbar and back up on deactivation.
- Activation does not change the title bar: always show the top-level container's name. Give access to the object's name through property sheets.
- Nesting: only one level is active at a time. Clicking a nested graph in an active worksheet only selects it (Figure 12.17: A selected graph within an active worksheet). Activating the graph by its Edit command shows its menus in the document menu bar (Figure 12.18: An active graph within a worksheet). Only the active object's interface and the top container's are shown; intervening parents do not stay visibly active.
- An embedded object supports visual editing at any magnification of the container's view. If it cannot at the current scale, or the container does not support it, open it in a separate window.
- When the user selects or activates another object, deactivate the current one and give focus to the new one, including an object nested in the active one.
- Deactivate on esc (the object stays selected). If the object uses esc internally, support shift+esc.
- Edits become part of the container immediately and automatically. Do not show an "Update changes?" box on deactivation. The user can abandon changes to the whole container if the top container has an explicit command that asks to save or discard.
- Edit is the common activating command; others can activate too. Play on a video clip can show Rewind, Stop and Fast Forward; Play is then a form of visual editing.

### The Active Hatched Border
- If the container allows an embedded object to change the container's interface, the editing application shows a hatched border around the object's boundary. For example, when an active object puts its menus in the top container's menu bar. The pattern is 45-degree diagonal lines (Figure 12.19: Hatched border around active embedded objects, a worksheet with column letters, rows and handles).
- The active object takes the appearance best for editing (frame adornments, gridlines, handles, editing aids). The border is part of the object's territory, so the object defines the pointer over it.
- A click within the hatched pattern (not on handles) acts as a click just inside the border edge. The hatched area is a hot zone that prevents inadvertent deactivation and eases selecting the content.

### Menu Integration
- Menus fall into two groups: primary container menus and active object menus.

#### Primary Container Menus
- The top container in a primary window controls its work area. If it has a menu bar, provide at least one menu whose commands apply to the container as a whole (a File menu for documents, with Open, Save, Print).
- Show the primary container menu at all times, whichever object is active. (Figure 12.20: Visual editing menu layout, a menu bar with File at the left as the primary container menu and Edit, View, Insert, Format, Help as active object menus.)

#### Object Menus
- An active object can add menus to the container's menu bar, holding commands for its content: moving, deleting, searching and replacing, creating new items, applying tools, styles, and Help. If no embedded object is active but the window is, the primary container is the active object.
- Active object menus typically fill most of the menu bar. Organise them as in the object's own window. Avoid naming them File or Window, which containers use. An object that uses only direct manipulation needs no menu.
- An active object's View menu holds only commands for that object. If the container needs its own document or window-level viewing commands while an object is active, put them on the container window's shortcut menu and the Window menu if present.
- Show a selected object's registered commands as submenus or separate menus. The active object also gives a shortcut menu for selected content in it (Figure 12.21: A shortcut menu for a selection in an active object, with Inverse, Zoom In, Cut, Copy, Delete, Properties).

### Keyboard Interface Integration
- Integrate access keys and shortcut keys as well as menus.

#### Access Keys
- Access keys in the primary container's menu and in active object menus are unique. Use the first letter of the container's menu as its access key ("F" for File; "W" for a workspace's Window menu; localised equivalents).
- Use other characters for active embedded object menu titles. (An object that once was a stand-alone document already avoids them.)
- Give an object's registered commands unique access keys, avoiding ones likely used by common container commands (Cut, Copy, Paste, Delete, Properties).
- If an access character repeats, pressing alt+letter cycles through the matches; the user presses enter to run the selected one (standard menu behaviour).

#### Shortcut Keys
- Follow the book's shortcut key guidelines for containers and objects. Active objects avoid keys already assigned to the container: include standard editing and transfer (Cut, Copy, Paste) keys, avoid File menu or system keys. There is no registration of shortcut keys for a selected object's commands.
- If both use the same key, the active object processes it first; if it does not, the container gets it (at every nesting level). To use it in the container the user must first click outside or deactivate the object.

### Toolbars, Frame Adornments, and Palette Windows
- Menus are easy to integrate because they follow conventions in a confined area. Toolbars, frame adornments (Figure 12.22: Sample toolbars, status bars, and frame adornments, a toolbar with style and font lists, a ruler, and a status bar "Ready, Pg27 Sec1 27/36 At 4.7" Ln8 Col 16, 100%") and palette windows are less predictable, so use a replacement strategy: show and remove them as whole sets, like menu titles.
- On activation the object's application asks for an area in the container for its tools. The container chooses to: replace its own tool occupying that space; add the tools if the space is free; or refuse (least desirable).
- The four locations for controls:

| Location | Description |
|---|---|
| Object frame | Object-specific controls (table header, local coordinate ruler) directly adjacent to the object, for tightly coupled interaction. An object such as a spreadsheet may include scroll bars if content exceeds its frame |
| Pane frame | View-specific controls at pane level; rulers and viewing tools |
| Document (primary container) window frame | Tools for the whole document, just inside any edge of the primary window frame: ribbons, drawing tools, status lines |
| Windowed | Tools in a palette window the user places as desired; floats above the primary window and other windows of which it is part |

- Decide location by scope (Figure 12.23: Possible locations for interface controls, labelled document frame, pane frame, windowed, and object frame).
- Avoid tool area placement that makes the view shift up and down as different-sized tool areas appear and disappear on activation of different objects.
- Container tool areas can stay visible while an object is active, so interacting with them can reactivate the container; the container decides whether to activate it or leave the object active. If an active object's toolbar buttons stand for primary container or workspace commands (Save, Print, Open), disable them.
- When the container is resized or scrolled, an active object and the toolbar or adornments on its object frame are clipped along with all content (same plane). The user can still edit the visible part and use the visible adornments.
- Containers that scroll in steps may keep parts of an embedded object out of view (a large picture in a cell, with the pane top aligned to row tops). Then the user opens the object in its own window.
- In a split window, a pane's frame clips adornments of nested embedded objects, but not by the extent of any parent object. Objects at the container edge may show adornments beyond the container's area; if the container displays items beyond the edge, show all adornments, otherwise clip at the edge.
- Do not move the object within its container to make room for adornments. A pane-level control can be clipped by the primary window frame, and a primary window adornment by other primary windows.

### Opening Embedded Objects
- A user can open an embedded object into its own window to see more of it or another view state. Register an Open command. Figure 12.24: An opened embedded worksheet, the container window with a separate window titled "Worksheet in Classical CD Review" and a File menu with Update Classical CD Review, Save Copy As..., Page Setup, Print (ctrl+P), "Exit & Return to Classical CD Review".
- The container shows the object masked with an "open" hatched pattern, lines at 45 degrees (Figure 12.25: An opened embedded object).
- Format the window title as "Object Name in Container Name" ("Sales Worksheet in Classical CD Review"), to stress that both are the same object. This applies only when opening; for visual editing do not change the title.
- An opened object is another view of the same object. Edits appear immediately and automatically in both views, with no update confirmation on close. You may include an "Update Container File Name" command so users can request an update when real-time updating is slow. On close, automatically update the presentation in the container.
- On the File menu, replace Close and Exit with "Close & Return to Container File Name" or "Exit & Return to Container File Name".
- If the object's application normally has file operations such as New or Open, remove them in this window or replace them (for example with Import) so the object's tie to its container is not cut. The model: the object in the window is always the one in the container.
- Replace Save As with "Save Copy As", which shows the Save As dialog but does not make the copy the active file.
- When opened, the object is selected in the container; the user can change the selection later. The container supplies selection appearance together with the open appearance (Figure 12.26: A selected open embedded object, with handles).
- Selected and open appearances apply only on the display; when printing while an object is open or active, print the presentation form with neither hatched pattern.
- An open object is still a working component: it can be selected or unselected and respond to container commands. Any number can be open. Closing the container window deactivates and closes all open embedded objects' windows.

### Editing a Linked Object
- A linked object can be stored in a location, moved or copied, and has its own properties. The container supplies Cut, Copy, Delete, Properties, handles, drop-down and shortcut menu items and property sheets for its linked objects.
- The container also provides the commands that activate the linked object, the same as those registered for the source's type. Editing a linked object always goes back to the link source, so its edit command is the source's. A link whose source is an embedded object can offer both Open (opens the embedded object) and Edit (opens the embedded object's container window and activates it for visual editing).
- Figure 12.27: Editing a link source, a container window with a Paint window "Horns - Paint" open as link source. Changes show in the container and in every other document linked to the same portion of the source. This is both the power and the danger of links.
- A linked object does not show the open hatched pattern when activated, because the source is elsewhere; the linked object is a stand-in. Editing it equals opening the source. The source window's title does not use the "in container" convention because the source is an independent object; the windows operate and close independently. If the source window is already visible, the linked object tells it to activate and it comes to the top of the Z order.
- The container of the linked object shows messages about opening the source, for example if the source cannot be accessed.

### Automatic and Manual Updating
- A new link is automatic by default: whenever the source changes, the representation changes with no extra input. Do not show an "Update Automatic Links Now?" box. If the update takes long, show a message box with the progress.
- Users can set the update property to manual; then they choose a command each time. A link can also update as part of the container's Update Fields, Recalc or similar command.

### Operations and Links
- Commands come from the container and the source. Container commands (Cut, Copy, Properties) are handled by the container. Commands registered by the source go back conceptually to the source: activating a linked object activates its source.
- Sometimes the linked object shows the result; sometimes the source comes to the top. Play and Rewind on a linked sound recording appear to work on the linked object; Edit or Open, which could change the source, run in the source.
- A link can play a sound in place but cannot edit in place. For the source to respond to editing, fully activate the source object with its containing objects and container. Double-clicking a linked object whose default is Edit opens the source (or its container) with the source object ready to edit; if open already, the window comes to the top of the Z order. You may scroll or change focus to make the source object easy to reach. The source window and linked object window operate and close independently.
- If a link source is in a read-only document, show a message box that edits cannot be saved to the source file.

### Types and Links
- A linked object caches its source's type at the last update. When the source type changes, links keep the old type and operations until an update or source activation. When the user chooses a command, the linked object compares the cached type with the source's current type: same, it forwards the operation; different, it tells its container. The container can carry out the new type's operation if the issued operation is syntactically identical to one registered for the new type, or show a message box if the operation is no longer supported. In either case the link adopts the new type and the container shows the new type's operations in the link's menu.

### Accessing Properties of Objects
- A linked object has properties: the source name, the source's type and the update basis (automatic or manual), plus related commands. The container offers them through a property sheet, and may add a Links dialog to view and change several links at once.

#### The Properties Command
- Give the container a Properties command and property sheets for any objects it contains. If it already has Properties for native data, use it for selected objects too; otherwise add it, preceded by a menu separator, to the drop-down and shortcut menus (Figure 12.28: The Properties command, shown on an Edit drop-down with a dedicated object menu and the shortcut menu for the object with Edit, Open, Cut, Copy, Paste, Delete, Properties). Also show properties when the user selects the object and presses alt+enter.
- The sheet shows all salient properties and values by category (Figure 12.29: Embedded object property sheets, tabs General and View).
- Follow the system format for property sheets. Use the short type name in the title bar; for a linked object precede with "Linked" ("Linked Worksheet").
- General page: icon, name, type, size and location of the object, and a Convert button to open the type conversion dialog.
- View page: properties for view and presentation in the container: scaling or position and display as content or icon. The Display as icon field has a Change Icon button (Figure 12.30: The Change Icon dialog box, with Current, Default and From file options, a file name and an icon strip, OK, Cancel, Browse).
- For a linked object add a Link page (Figure 12.31): "Linked To" source path with a Change Source button; Update Automatically or Manually; Last Update date and time ("Date Unknown", "Time Unknown"); buttons Open Source, Update Now, Break Link; OK and Cancel. Link buttons:
  - Break Link disconnects the selected link.
  - Update Now forces the link to connect to its source and fetch the latest information.
  - Open Source opens the link source.
  - Change Source opens a dialog like the common Open dialog to change the source.

#### The Links Command
- A Links command opens a dialog to display and manage several links (Figure 12.32: The Links dialog box). A list box lists the container's links with columns Links (source name), Type and Update; buttons OK, Cancel, Update Now, Open Source, Change Source, Break Link; below the list, Type, and Update radio buttons Automatically, Manually.
- Each row has the link source name, source object type (short type name) and automatic or manual. If the source cannot be found, "Unavailable" shows in the update status column.
- If the selection includes linked objects when the user chooses Links, show those links selected and scroll the list so the first selected link is at the top.
- Allow 15 characters for the short type name field and room for the whole words "Automatic" and "Manual". When the user selects a link, show its type, name and update basis at the bottom.
- Open Source is the default command when focus is in the list; double-clicking an item opens the source.
- Change Source shows a version of the Open dialog. If the user enters a source that does not exist and clicks the default button, show the message box (Figure 12.33, titled with the container name): "The source you entered cannot be found. Do you want to change it?" with Yes and No. Yes shows the Change Source dialog to correct the string; No stores the unparsed display name of the source until the user links to a newly created object that satisfies the reference. The container may also allow connecting only to valid links.
- If the user changes a link source or its folder and other links in the container use the same original source, the container may offer to change them (Figure 12.34): "The selected link has been changed. This document contains additional links to source name. Do you want to change additional links?" with Yes and No.

### Converting Types
- To edit an object with a different application, provide a Convert dialog (Figure 12.35) reached from a Convert to button beside the Object type field in the property sheet. (Earlier guidance put a Convert command on the selected object's menu; this may still be supported, but the button is preferred.)
- The dialog shows the current type and a list of possible conversions: all types registered as able to read the object's format; reverse conversion is not guaranteed. It has Convert to and Activate as radio buttons, an Object type list, Display as icon, OK, Cancel and a Result text.
- OK converts at once; if the object is open, the container closes it first.
- The converting application causes minimal UI impact: do not show its primary window, but give a progress indicator message box with controls to watch or interrupt.
- If conversion can lose data, show a warning message box saying so and ask for confirmation before continuing. Be as specific as possible ("Text properties will not be preserved.").
- Activate as changes the type association: the object's type stays but its activation command goes to another application. Conversion affects only the converted object; changing the activation association changes it for all embedded objects of that type (converting one rich-text document to text affects only it; Activate as affects every embedded rich-text object).
- Result text at the bottom:

| Function | Resulting text |
|---|---|
| Convert to a new type | "Permanently changes the selected Existing Type Name object to a New Type Name object." |
| Convert and display as icon | "Permanently changes the selected Existing Type Name object. The object will be displayed as an icon." |
| No type change | "The New Type Name you selected is the same as the type of the selected object, so its type will not be converted." |
| Change the activation association | "Every Existing Type Name object will be activated as a New Type Name object, but will not be converted to the new type." |
| Change the activation association and display as icon | "Every Existing Type Name object will be activated as a New Type Name object, and will be converted to the new type. The selected object will be displayed as an icon." |

- For linked objects disable Convert to; conversion must happen on the source. If no types are registered for alternative activation, also disable Activate as. If the user can do neither, disable the Convert to button that opens the dialog.

### Using Handles
- A container shows handles for an embedded or linked object when it is selected individually. When selected and not active only scaling of the object (its cached metafile) is possible. If the container uses handles to show selection but does not support scaling, use the hollow form of handles.
- When an embedded object is active for visual editing it shows its own handles inside the active hatched pattern (Figure 12.36: An active embedded object with handles).
- What dragging a handle does is defined by the object's application. Recommended: cropping (show more or less of the content and adjust the viewing portion). If cropping does not fit, use an operation that fits the context or just support scaling. If no operation is meaningful but handles are needed to show active selection, use hollow handles.

### Displaying Messages
- Message boxes and status-line messages for OLE interaction, in addition to those described earlier. The system supplies most of the message boxes.

#### Object Application Messages
| Message | When to use |
|---|---|
| ApplicationName can be run only from within an application. | The user tries to open an object that can be opened only within a container |
| This action cannot be completed because ApplicationName is busy. Click SwitchTo to activate ApplicationName and correct the problem. | The object's application is running but busy (printing, waiting at a modal message box) or has stopped responding |
| The application necessary to activate this long type name is unavailable. You can activate it as, or convert it to, another type of object. | The user tries to activate an object and the container cannot find its application (type not registered, or the network server is unavailable) |
| Some links could not be updated because their sources are currently unavailable. | The container requests an update of linked objects and the source files cannot provide it |
| This action cannot be completed because the selected link's source is currently unavailable. | The user chooses a command on a linked object and the source is unavailable |
| The link is no longer an old object type and cannot respond to the verb command. You may choose a different command. | The link's source type changed but the linked object does not reflect it, and the command is not supported by the new type |
| Updating links... #% complete. | Links are being updated |

#### Status-Line Messages
- Suggested status-line messages for commands on the primary container menu (usually File) of an opened object:

| Command | Status line message |
|---|---|
| Update Container-Document | Updates the appearance of this Type Name in Container-Document. |
| Close and return to Container-Document | Closes Object Name and returns to Container-Document. |
| Save Copy As | Saves a copy of Type Name in a separate file. |
| Exit and return to Container-Document | Exits Object Application and returns to Container-Document. |

- If the open object is in an MDI application with other open documents, Exit and Return to should simply be Exit; a successful return is not guaranteed because the container may be one of the other documents in that MDI instance.
- Recommended status-line messages for the Edit menu of containers:

| Command | Status-line message |
|---|---|
| Paste Object Name* | Inserts the content of the Clipboard as Object Name. |
| Paste Special | Inserts the content of the Clipboard with format options. |
| Paste Link [to Object Name*] | Inserts a link to Object Name. |
| Paste Shortcut [to Object Name*] | Inserts a shortcut icon to Object Name. |
| Insert Object | Inserts a new object. |
| [Linked] Object Name* [Object] | Applies the following commands to Object Name. |
| [Linked] Object Name* [Object] Command | Varies based on command. |
| [Linked] Object Name* [Object] Properties | Allows properties of Object Name to be viewed or modified. |
| Links | Allows links to be viewed, updated, opened, or removed. |

*Object Name is either the short type name or the file name.

| Command | Status-line message |
|---|---|
| Show Objects | Displays the borders around objects (toggle). |
| Select Object (when the user selects an object) | Enables the user to double-click or press enter to Default Command Object Name. |

- The registry's default command contains an ampersand and access key indicator; strip these before showing the verb on the status line.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| w99-12-01 | Content, not the managing application, holds attention; data is not tied to its native editing window | adopt | Content opens and edits in the page where it appears | principles, interaction |
| w99-12-02 | Distinguish embedded (own copy, no tie to source) from linked (live view of a source; changes go both ways) | adopt | Name the two kinds in the UI: "Copy" and "Linked to"; show which kind a block is | card, status-label, writing |
| w99-12-03 | Containers nest embedded and linked objects to any level with one interaction model at each level | adapt | Allow one level of embedded content in a card or panel; same rules at each level | card, panel |
| w99-12-04 | Pasting inserts an embedded object, or native data, a transformed form, or only salient properties | adapt | Paste inserts the content in the target's own form (rich text, table, image) | interaction, text-field |
| w99-12-05 | The Paste command's label says what will happen: file name suffix, short type name ("Paste Worksheet"), or plain Paste for native data | adopt | Menu item reads "Paste" plus the short type word when the type differs | menu, writing |
| w99-12-06 | Paste Special offers native data, embedded object or linked object in a dialog with a format list | adopt | A "Paste special" dialog with a list of formats | popover-dialog, select |
| w99-12-07 | Paste Special format list: full type name first, "Linked" before a linked type, destination terms for native formats, default selected equals Paste | adopt | | popover-dialog, writing |
| w99-12-08 | Paste Special has Paste and Paste link choices, a Display as icon check box, and Result text describing the outcome | adapt | Radio pair, a check box and a result sentence under the list; no picture | checkbox-radio, popover-dialog, form |
| w99-12-09 | Standard Result sentences for each paste outcome (six texts) | adopt | Keep the wording as the result line of the paste dialog | writing, popover-dialog |
| w99-12-10 | Paste Link command, with "to Object Name" when it makes a linked object; Paste Shortcut and Create Shortcut where icons are used | adapt | "Paste link" and "Copy link" in the menu; no shortcut icons | menu |
| w99-12-11 | Support drag and drop to create embedded or linked objects; the container interprets the drop from source and target context | adopt | Drag between areas; drop target decides move, copy or link | interaction |
| w99-12-12 | A nondefault drag shows a menu at the end of the drag (Move Here, Copy Here, Link Here, Create Shortcut Here, Cancel) | adapt | Hold a modifier key for the alternative; show a small menu on drop when the key is held | menu, interaction |
| w99-12-13 | The default is to present dropped content as content, not an icon; icon only when asked or when the content cannot be shown | adopt | | card, interaction |
| w99-12-14 | Scraps: selected data transferred to the desktop becomes a file icon and a link becomes a shortcut icon; integrate when dropped back | leave | outside the desktop-only scope: desktop scraps and shortcut icons are operating-system shell objects | - |
| w99-12-15 | Put Insert Object on the Insert menu, or the Edit menu if there is none | adopt | An Insert menu | menu |
| w99-12-16 | Insert Object dialog: Create new or Create from file, an Object type list, a file box with Browse, a Link check box only for Create from file, Display as icon, Result text | adapt | Insert dialog with a segmented type list or a file picker; link option only for files | popover-dialog, checkbox-radio, select, form |
| w99-12-17 | Linked objects only come from existing files | adopt | The link option is not offered for new objects | form |
| w99-12-18 | A linked object shown as an icon carries a link symbol | adapt | Link icon plus the word "Linked" | icons, status-label |
| w99-12-19 | A non-OLE file can only be inserted as an icon (a package) | leave | outside the desktop-only scope: OLE packages are a programming interface | - |
| w99-12-20 | Standard Result sentences of the Insert Object dialog (six texts) | adopt | Keep the wording as the result line of the insert dialog | writing, popover-dialog |
| w99-12-21 | Use the current selection to format the new object (a graph from selected table data) | adopt | | interaction, chart |
| w99-12-22 | An inserted object follows paste rules: replace the selection in text or lists; add the object elsewhere and place by context | adopt | | interaction, text-field |
| w99-12-23 | An automatically linked new object is added beside the selection and becomes the selection | adopt | | interaction |
| w99-12-24 | Activate an embedded object after insertion; do not activate a linked one | adopt | | interaction |
| w99-12-25 | Offer toolbar buttons or menu commands for frequently inserted types, doing the same faster than the dialog | adopt | Insert buttons for common types in the top bar | button, top-bar |
| w99-12-26 | In content presentation an object may look like native content | adopt | Embedded content uses the same surface and type tokens as the rest | surface, card |
| w99-12-27 | A Show Objects command draws a 1 px solid border in window text colour around embedded objects and a dotted border around linked ones | adapt | "Show linked content" toggle outlines linked blocks with a 1 px token outline; the kind is also named in a label, not only by line style | interaction, accessibility |
| w99-12-28 | A linked object that may be out of date gets a dotted border in the grayed-text colour | adapt | A "May be out of date" status label with icon, word and colour | status-label, accessibility |
| w99-12-29 | Draw borders on first-level objects only | adopt | | card |
| w99-12-30 | Extra distinctions for object kinds must differ from standard visual states | adopt | | accessibility, interaction |
| w99-12-31 | A Display as icon object shows the icon of its original type; a link adds the shortcut graphic; use the system icon if none is registered | adopt | Type icon from the icon set; fallback generic icon | icons |
| w99-12-32 | Icon label order for embedded objects: readable name, short type name, full type name, "Document" | adopt | | writing, icons |
| w99-12-33 | Linked icon label: "Shortcut to" plus the source name, no path, no extension unless shown by user preference | adapt | "Link to" plus the name, no path | writing, icons |
| w99-12-34 | Several links into one file are told apart by the tail of the link path, with "!" for data ranges, using only valid file-name characters | adapt | Append the range after the name ("Prices, B4:D9") | writing |
| w99-12-35 | Linked and embedded objects support the same mouse and keyboard selection as native objects | adopt | | interaction |
| w99-12-36 | The container draws the selected look; a linked object in a multiple selection and a single selected object (handles) | adapt | A 2 px selection outline token with corner handles for resizable content | interaction, shape |
| w99-12-37 | A linked object gets the shortcut graphic in its lower left corner; the status bar describes how to activate | adapt | Link icon on the object; a hint line gives the activation key | status-label, tooltip |
| w99-12-38 | An object shown as an icon uses the selection look of icons in folders | adopt | Same selected look as nav items and list rows | nav-item, data-table |
| w99-12-39 | The container always shows the commands for its objects; selecting an object inside a larger selection enables whole-selection commands, selecting only the object enables its own | adopt | Disable, do not hide, commands that do not apply | menu, interaction |
| w99-12-40 | Object commands on an Edit submenu or separate menu named by the object, "Worksheet Object" or "Linked Worksheet Object"; "Object" disabled when nothing is selected; first letter is the access key | adapt | An "Object" menu item that names the selected object; disabled with no selection; no underlined access key | menu, writing |
| w99-12-41 | Resizing a selected non-active object scales it | adopt | | interaction, images |
| w99-12-42 | Shortcut menu for a selected object by secondary click, shift+F10 or the Application key; holds transfer and registered commands as flat items; includes Properties | adopt | Context menu on right click and the context menu key, flat items | menu, interaction |
| w99-12-43 | Add state-dependent commands (disable Rewind when rewound) | adopt | | menu |
| w99-12-44 | For an unregistered object type still offer transfer, alignment, Edit and Properties; Edit explains and offers another application or conversion | adapt | Unknown content shows an inline message with "Open with" and "Convert" | inline-message, popover-dialog |
| w99-12-45 | Selecting gives access to whole-object commands; activating gives access to the content | adopt | | interaction |
| w99-12-46 | Outside-in activation needs an explicit command (Edit, Play) or a shortcut such as double-click; clicking a selected object only reselects | adopt | Double-click or enter to edit embedded content; single click selects | interaction |
| w99-12-47 | Most containers use outside-in because it eases selection and avoids slow accidental activation | adopt | | interaction |
| w99-12-48 | A selected, inactive outside-in object shows the standard arrow pointer; the object's pointer applies once active | adopt | Default pointer on inactive embedded content | interaction |
| w99-12-49 | Inside-out activation: the object responds as the pointer moves over it; used when activation is cheap; selecting the whole object uses its border or handle | adapt | Embedded editors that are cheap (text, small tables) are always live; the border selects the block | interaction, text-field |
| w99-12-50 | The container decides how activation works, whatever the object registers, and does it the same for the same type | adopt | | interaction |
| w99-12-51 | Visual editing: edit the object in place; Edit from menu, double-click as default, enter as shortcut | adopt | | interaction |
| w99-12-52 | An active object blends its interface into the container: frame adornments, menus (add or replace), toolbars, status bars, palettes, context menus; the container controls the degree and may suppress it | adapt | An active block shows its toolbar in the top bar slot; the page decides which actions appear | top-bar, menu, interaction |
| w99-12-53 | On activation do not scroll or shift the rest of the content | adopt | Reserve the toolbar space; nothing moves (see Apple 2014-windows-32) | layout, interaction |
| w99-12-54 | The title bar keeps the top-level container's name when an embedded object is active; object name via properties | adopt | The page title does not change while editing a block | page-header |
| w99-12-55 | Only one nesting level is active; clicking a nested object selects it; show only the active object's and the top container's interface | adopt | | interaction, card |
| w99-12-56 | An object supports visual editing at any view magnification; otherwise open it in a separate window | adapt | Zoom does not disable editing; if a block cannot edit in place, open it on its own page | interaction, layout |
| w99-12-57 | Selecting or activating another object deactivates the current one and moves focus, including nested ones | adopt | | interaction |
| w99-12-58 | esc deactivates and leaves the object selected; shift+esc if esc is used inside | adopt | esc leaves edit mode and keeps the block selected | interaction |
| w99-12-59 | Edits join the container at once; no "Update changes?" prompt on deactivation; the user abandons changes by the top container's save or discard command | adopt | Autosave edits; undo is the safety net | interaction, popover-dialog |
| w99-12-60 | Other commands, such as Play, can activate an object; Play shows Rewind, Stop, Fast Forward | adopt | | interaction, button |
| w99-12-61 | The editing application draws a hatched border of 45-degree diagonal lines around an active object that changes the container's interface | adapt | A 2 px solid outline token in the focus colour plus the label "Editing"; no hatch pattern | accessibility, shape |
| w99-12-62 | Active object shows its own editing aids (frame adornments, gridlines, handles) and defines the pointer over its border | adapt | Editing aids appear only in edit mode | interaction |
| w99-12-63 | Clicks in the hatched area act as clicks just inside the border; a hot zone against accidental deactivation | adapt | A padding zone inside the outline counts as inside | interaction, spacing |
| w99-12-64 | Show the primary container menu at all times, whichever object is active | adopt | The app menu and top bar stay constant | menu, top-bar |
| w99-12-65 | An active object adds menus for working on its content (move, delete, search and replace, new items, tools, styles, Help); organise as in its own window; avoid File and Window titles; none needed for direct manipulation only | adapt | Edit-mode actions sit in a contextual toolbar; no menu is named File or Window except the app's | menu, top-bar |
| w99-12-66 | An active object's View menu has only its commands; container view commands go on the container's shortcut menu and Window menu | adopt | | menu |
| w99-12-67 | A selected object's registered commands appear as submenus or separate menus; active content has its own shortcut menu | adopt | | menu |
| w99-12-68 | Access keys: container menu uses first letter (F, W); object menus use others; registered commands unique and not clashing with Cut, Copy, Paste, Delete, Properties | adapt | No underlined access letters; menus open by key and move by arrow keys and type-ahead on the first letter, with distinct first letters where possible | menu, accessibility |
| w99-12-69 | Repeated access characters cycle with alt+letter and enter runs the match | adapt | Type-ahead on a repeated first letter cycles through matches; enter runs the selected item | menu |
| w99-12-70 | Shortcut keys: active objects include standard Cut, Copy, Paste keys and avoid File menu or system keys; no registration for object commands | adopt | | interaction, accessibility |
| w99-12-71 | The active object processes a shared shortcut first; the container gets it if the object does not; to reach the container the user deactivates the object | adopt | Focus inside the editor wins; focus outside goes to the app | interaction |
| w99-12-72 | Toolbars, adornments and palette windows are shown and removed as whole sets (replacement strategy) | adopt | | top-bar, interaction |
| w99-12-73 | The container chooses to replace its own tool, add the object's tool, or refuse (least desirable) | adapt | Replace in the same slot; adding a second row only if there is room; never refuse | top-bar |
| w99-12-74 | Four control locations: object frame, pane frame, document window frame, windowed palette; choose by scope | adapt | Controls sit on the block (object), on the panel (pane), in the top bar (document); floating palettes are popovers | card, panel, top-bar, popover-dialog |
| w99-12-75 | Avoid tool areas that shift the view up and down as objects are activated | adopt | Fixed-height toolbar slot (see w99-12-53) | layout, top-bar |
| w99-12-76 | Container tools stay usable while an object is active; interacting with them can reactivate the container; disable an active object's buttons that stand for container commands (Save, Print, Open) | adopt | | top-bar, button |
| w99-12-77 | Active object, its toolbar and adornments on the object frame are clipped with the content on scroll or resize, still editable | adopt | | layout |
| w99-12-78 | Stepped scrolling may hide parts of an embedded object; then open it in its own window | adopt | | interaction, layout |
| w99-12-79 | Pane frames clip nested adornments but not by a parent's extent; edge adornments may extend beyond if the container shows items beyond the edge; do not move the object to make room | adopt | | layout |
| w99-12-80 | Open an embedded object in its own window through a registered Open command to see more or another view state | adapt | "Open in page" opens the block on its own page | button, menu, layout |
| w99-12-81 | The container masks an open object with an open hatched pattern of 45-degree lines | adapt | The block shows a "Open in another window" label and a muted surface | surface, status-label |
| w99-12-82 | Title of an opened object: "Object Name in Container Name"; not changed for visual editing | adopt | Page title "Sales Worksheet in Classical CD Review" | page-header, writing |
| w99-12-83 | An opened object is another view of the same object; edits show at once in both; no confirmation on close; optional Update command; presentation updated on close | adopt | | interaction |
| w99-12-84 | In the opened window File shows "Close & Return to Container" and "Exit & Return to Container" in place of Close and Exit | adapt | "Close and return to Container" button | button, menu |
| w99-12-85 | Remove or replace New and Open in the opened window (for example Import) so the link to the container is kept; use Save Copy As instead of Save As | adopt | | menu |
| w99-12-86 | An opened object is selected in the container, with selection look plus open look | adopt | | interaction |
| w99-12-87 | Selected and open appearances are display only; print the presentation form without hatching | adopt | Print styles drop outlines | interaction |
| w99-12-88 | An open object still works as a component of its container; any number may be open; closing the container closes them | adopt | | interaction |
| w99-12-89 | A container supplies Cut, Copy, Delete, Properties, handles, menus and property sheets for linked objects | adopt | | menu, interaction |
| w99-12-90 | Edit on a linked object goes back to its source, with the source's commands; Open and Edit differ when the source is embedded | adopt | "Edit source" opens the source | menu, link |
| w99-12-91 | Changes to a link source show in every document that links to it (power and danger) | adopt | Warn when editing a source that other places link to | inline-message, messages |
| w99-12-92 | The linked object does not show the open hatch; source window and linked window operate and close independently; an open source comes to the top | adopt | | interaction |
| w99-12-93 | The container shows messages about opening a link source, such as when it cannot be reached | adopt | Inline message at the linked block | inline-message |
| w99-12-94 | A new link is automatic by default; do not ask "Update Automatic Links Now?"; show progress if long | adopt | | progress, interaction |
| w99-12-95 | Users can set a link to manual and update it by command or the container's update command | adopt | A switch "Update automatically" and an "Update now" button | switch, button |
| w99-12-96 | Container commands are done by the container; source-registered commands pass to the source; Play and Rewind act on the link, Edit and Open on the source | adopt | | interaction |
| w99-12-97 | Links cannot edit in place; activating the source fully shows it ready to edit, scrolled to the object; windows operate independently | adopt | | interaction |
| w99-12-98 | A link into a read-only document warns that edits cannot be saved to the source | adopt | Inline message with icon, word and colour | inline-message |
| w99-12-99 | A link caches its source type; on mismatch the container runs the new type's operation if identical, otherwise shows a message; the link adopts the new type | adapt | If a source changes kind, refresh the link and say what changed | inline-message, messages |
| w99-12-100 | Provide Properties and property sheets for objects; reuse the container's Properties; add after a separator; alt+enter shows properties | adapt | Properties in the context menu and the key for "Get info" on the platform | menu, panel |
| w99-12-101 | Property sheet: grouped by category, short type name in the title (with "Linked"), General page (icon, name, type, size, location, Convert), View page (scale, position, content or icon, Change Icon) | adopt | A properties panel with tabs General and View | tabs, panel, form |
| w99-12-102 | Change Icon dialog with Current, Default, From file | leave | outside the desktop-only scope: icon file selection from executables is operating-system plumbing | - |
| w99-12-103 | Link page of a linked object: source path, Change Source, Update Automatically or Manually, Last Update, Open Source, Update Now, Break Link | adopt | A "Link" tab with the same fields and buttons | tabs, form, button |
| w99-12-104 | Links command opens a dialog listing all links with source, short type (15 characters), Update (Automatic or Manual), and Update Now, Open Source, Change Source, Break Link | adopt | A "Links" panel with a table and these buttons | data-table, popover-dialog, button |
| w99-12-105 | "Unavailable" shows in the update column when a source cannot be found | adopt | Status label with icon, word "Unavailable" and colour | status-label |
| w99-12-106 | Links with selected linked objects open with them selected and scrolled to the first | adopt | | data-table |
| w99-12-107 | In the Links list, Open Source is the default; double-click opens the source; selected link's details shown below | adopt | | data-table, interaction |
| w99-12-108 | Change Source: if the source is not found, ask "The source you entered cannot be found. Do you want to change it?"; Yes reopens, No keeps the unparsed name until it can be satisfied | adapt | Inline message under the field with "Fix" and "Keep as is" buttons rather than Yes and No | inline-message, form, writing |
| w99-12-109 | Offer to change other links to the same source after a source change | adopt | | popover-dialog |
| w99-12-110 | Convert dialog reached from a Convert to button beside Object type in the properties; lists types able to read the format; converts at once; closes an open object first | adopt | | popover-dialog, button, select |
| w99-12-111 | Conversion runs with minimal UI: no primary window of the converter, a progress message with controls to watch or interrupt | adopt | | progress |
| w99-12-112 | Warn before a conversion that can lose data, naming what is lost; ask for confirmation | adopt | "Text properties will not be preserved." with Convert and Cancel | popover-dialog, messages |
| w99-12-113 | Activate as changes the activation association for all objects of a type; Convert changes only the one object | adopt | Say plainly which scope applies | form, writing |
| w99-12-114 | Convert dialog Result sentences (five texts) | adopt | Keep the wording | writing, popover-dialog |
| w99-12-115 | Disable Convert to for linked objects, disable Activate as if no types are registered, disable the button if neither is possible | adopt | | button |
| w99-12-116 | A selected non-active object shows handles that scale it; use hollow handles if scaling is not supported | adapt | Resize handles only when resizable; no handles when not | interaction, images |
| w99-12-117 | An active object shows its own handles inside the hatched border; dragging crops (recommended), scales, or does what fits; hollow handles if nothing is meaningful | adapt | Dragging a handle crops images, resizes other blocks; no hollow handles | images, interaction |
| w99-12-118 | Message: ApplicationName can be run only from within an application | leave | outside the desktop-only scope: OLE messages for objects tied to an application | - |
| w99-12-119 | Message: action cannot be completed because ApplicationName is busy, with SwitchTo | leave | outside the desktop-only scope: OLE application busy state | - |
| w99-12-120 | Message: the application needed to activate this type is unavailable; activate it as, or convert it to, another type | adapt | "This content cannot be opened here. Open with another type or convert it." in an inline message | inline-message, writing |
| w99-12-121 | Message: some links could not be updated because their sources are unavailable | adopt | Inline message, same wording | inline-message, messages |
| w99-12-122 | Message: the selected link's source is currently unavailable | adopt | | inline-message |
| w99-12-123 | Message: the link is no longer an old object type and cannot respond to the verb command | adapt | "This link's source changed. Choose another command." | inline-message, writing |
| w99-12-124 | Progress message "Updating links... #% complete." | adopt | Progress component with the same words | progress |
| w99-12-125 | Status-line text for the opened object's File menu commands (Update, Close and return, Save Copy As, Exit and return) | adopt | One-line hint under the menu or in tooltips with the same sentences | menu, tooltip |
| w99-12-126 | In an MDI application the Exit and Return command is simply Exit | leave | outside the desktop-only scope: MDI is not used (see the Chapter 10 note) | - |
| w99-12-127 | Status-line text for the container's Edit menu commands (Paste, Paste Special, Paste Link, Paste Shortcut, Insert Object, object commands, Properties, Links) | adopt | Hint lines or tooltips with the same sentences | menu, tooltip |
| w99-12-128 | Status text for Show Objects and for Select Object ("double-click or press enter to Default Command Object Name"), with the ampersand stripped | adopt | Hint line states the activation key | tooltip, writing |
