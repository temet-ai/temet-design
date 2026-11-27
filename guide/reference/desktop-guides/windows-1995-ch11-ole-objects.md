---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: "The Windows Interface Guidelines for Software Design: Chapter 11 Working with OLE Embedded and OLE Linked Objects"
document: windows-1995
chapters:
  - "Chapter 11 Working with OLE Embedded and OLE Linked Objects"
source: https://aresluna.org/ui-style-guides/Windows/The%20Windows%20Interface%20Guidelines%20for%20Software%20Design%20(1995).pdf
pages: PDF pages 299-360 (printed pages 277-337; PDF 360 is a blank page)
read: in full
---

# Chapter 11 Working with OLE Embedded and OLE Linked Objects (Windows 1995)

## What it covers
How a container (such as a compound document) presents and works with objects from other applications, either embedded (a full copy with its own editing) or linked (a stand-in for an object elsewhere). It covers creating, displaying, selecting, activating, editing in place, menus, toolbars, properties, links, conversion, handles, undo and messages. The real chapter title is "Working with OLE Embedded and OLE Linked Objects" (the heading kept above is the one given in the brief). Its interaction rules (selection, activation in place, merging menus and toolbars, feedback) are design practice; the OLE programming interfaces and registry flags are plumbing.

## Principles
- As data becomes the focus of design, content, not the managing application, holds the user's attention; data keeps its viewing and editing ability in any container.
- The interaction model is the same at every level of nesting.
- The container decides how objects are activated, how far their interface blends with its own, and how they are shown, whatever the object prefers.
- A container activates objects of the same type consistently; unpredictability harms usability.
- Edits to an active or open embedded object become part of the container at once, like native data; there is no "Update changes?" prompt.
- An opened object is another window onto the same object, not a separate copy.
- Editing a linked object always takes the user to the link source, and a link can change many documents at once, which is both its power and its danger.
- The selected, open and active appearances are display-only: never print them.
- Integrate menus, toolbars and palettes by replacing whole sets, not individual controls.
- Avoid shifting the view when an object activates.

## Rules and values
### The Interaction Model
- Data can move to other containers and keep its viewing and editing ability there. Compound documents illustrate it but are not the only expression.
- Figure 11.1: a compound document: word-processing text, a table from a spreadsheet, a sound recording and pictures from other applications (a "Classical CD Review" article with a sales table and boxed reviews).
- An embedded object keeps its native, full-featured editing and operating capability in its new container. A linked object represents or gives access to another object elsewhere in the same or another container.
- Containers generally support any depth of nesting of embedded and linked objects (for example a chart in a worksheet in a word-processing document), with the same interaction model at each level.

### Creating OLE Embedded and OLE Linked Objects
- They result from transferring existing objects or creating new objects of a type.

### Transferring Objects
- Transfer follows basic command and direct manipulation methods; the next sections add rules for creating embedded or linked objects.

### The Paste Command
- Paste should give the most complete form of the transferred object: it is embedded. A container that handles the object directly may instead accept native data, or a partial or transformed form.
- The Paste command's format tells the user how the container takes the object. When the user copies a file object that the container can embed, add the object's filename as a suffix to Paste. If the object is only part of a file, use the short type name: Paste Worksheet, Paste Recording (Figure 11.2). A bare Paste implies native data. The short type name comes from the registry.

### The Paste Special Command
- Supply Paste Special so users can choose native data, an embedded object or a linked object. It opens a dialog with a list box of the formats the data can take in the container (Figure 11.3: Paste Special: Source line "cdsales.xls!r1c1:r4c5"; Paste and Paste link option buttons; "As:" list with Microsoft Excel Worksheet, Word Table, Formatted Text (RTF), Unformatted Text; Display as icon check box; OK and Cancel; a Result section with picture and text).
- In the format list, put the object's full type name first, then other suitable native forms. For a linked object cut or copied, precede its type with "Linked" (for example "Linked Microsoft Excel Worksheet"). Native formats begin with the destination application's name, in the terms its own menus use.
- The initially selected format is the one the Paste command uses (for example the format of Paste Object Filename or Paste Short Type Name).
- Paste Link creates a linked object (Figure 11.4: Paste Link selected; Result text mentions a Shortcut icon).
- A Display As Icon check box shows the object as an icon. A Result section at the bottom has text and pictures describing the outcome. Table 11.1 gives the text:

| Function | Resulting text |
|---|---|
| Paste as an OLE embedded object | "Inserts the contents of the Clipboard into your document so you that you may activate it using CompanyName ApplicationName." (the source repeats "you that you") |
| Paste as an OLE embedded object so that it appears as an icon | "Inserts the contents of the Clipboard into your document so you that you may activate it using CompanyName ApplicationName application. It will be displayed as an icon." |
| Paste as native data | "Inserts the contents of the Clipboard into your document as Native Type Name. [Optional additional Help sentence.]" |
| Paste as an OLE linked object | "Inserts a picture of the contents of the Clipboard into your document. Paste Link creates a link to the source file so that changes to the source file will be reflected in your document." |
| Paste as an OLE linked object so that it appears as a shortcut icon | "Inserts a Shortcut icon into your document which represents the contents of the Clipboard. A link is created to the source file so that changes to the source file will be reflected in your document." |
| Paste as linked native data | "Inserts the contents of the Clipboard into your document as Native Type Name. A link is created to the source file so that changes to the source file will be reflected in your document." |

### The Paste Link, Paste Shortcut, and Create Shortcut Commands
- If linking is common, optionally add a command that speeds it up.
- Use Paste Link for a linked object or linked native data. For a linked object add the name preceded by "to", for example "Paste Link to Latest Sales". Omitting the name implies linked native data.
- Use Paste Shortcut to make a linked object shown as a shortcut icon. You can add Create Shortcut to make a shortcut icon in the container. Use these in containers where icons are common.

### Direct Manipulation
- Also support direct manipulation such as drag and drop for creating embedded or linked objects. The container interprets a drag using the source's type and format and its own context (type, default transfer operation). Dragging spreadsheet cells into a word-processing document can make an embedded table; dragging them inside the spreadsheet just moves the data. The drop target may decide whether a link results.
- For nondefault drag and drop, the container shows a pop-up menu at the end of the drag with transfer commands, possibly several formats or presentations. Figure 11.5 example: Move Here, Copy Here, Link Here, Link Cell Here, Create Shortcut Here, Cancel. Link Here gives a native data link; Link Short Type Name Here gives a linked object shown as content; Create Shortcut Here gives a linked object shown as an icon. Choices depend on what the container supports.
- For most document types, make the default command give the data or content presentation (for a link, a representation of the content), not an icon.
- If the user chooses Create Shortcut Here, show the object as an icon. If the object cannot be shown as content (for example it does not support OLE), always show an icon.

### Transfer of Data to Desktop
- With OLE transfer support, users can move a data selection to the desktop or folders. Move or copy (Cut, Copy, Paste or direct manipulation) makes a file icon called a scrap. A link makes a shortcut icon that represents a shortcut into a document.
- When a scrap is transferred into a container your application supports, integrate it as if it came from the original source: a range of cells dropped as a scrap on the desktop, then into a word-processing document, is incorporated as if transferred directly from the spreadsheet; moved back into the spreadsheet it is integrated as if transferred within the sheet. Internal transfers of native data normally reposition the data, not transform it.

### Inserting New Objects
- You can let users create embedded or linked objects by making a new object from an existing object or type and inserting it in the container.

### The Insert Object Command
- Put Insert Object on the menu that creates or imports new objects, such as an Insert menu; if there is none, use the Edit menu. It opens the Insert Object dialog (Figure 11.6: option buttons Create new and Create from file; Object type list: Animation, Bitmap Image, Media Clip, MIDI Sequence, MS PowerPoint Presentation, MS PowerPoint Slide, Microsoft Excel Worksheet; OK, Cancel; Display as icon; Result section with picture and text).
- The type list holds the type names of registered types. OK creates and embeds an object of the selected type.
- Create From File and Link create an embedded or linked object from an existing file; the result equals directly copying or linking the file.
- Choosing Create From File removes the Object Type list and shows a text box and a Browse button (Figure 11.7: "File:" text box showing `c:\sales\reports\district.xls`; Browse; Display as icon; Result text). Ignore any selection formerly in the Object Type list.
- The text box starts with the current directory, editable. Browse opens an Open dialog to pick a file. The file's type decides the object's type.
- The Link check box creates a linked object to the file. Show it only after Create From File is chosen; no linked object can come from Create New, since links need an existing file.
- Display As Icon shows the object as an icon; the icon appears under the check box. A linked object shown as an icon equals a shortcut icon and should carry the link symbol over the icon.
- A non-OLE file can only be inserted as an icon, giving an OLE package (an OLE encapsulation of a file that can be embedded). Packages allow limited editing and viewing, so support OLE for all your object types to avoid conversion to packages.
- Table 11.2 gives the Result text:

| Function | Resulting text |
|---|---|
| Create a new embedded object from the selected type | "Inserts a new Type Name into your document." |
| ... and display it as an icon | "Inserts a new Type Name into your document as an icon." |
| Create a new embedded object from a selected file | "Inserts the contents of the file as an object into your document so that you may activate it using the application which created it." |
| ... (copies the file) and display it as an icon | "Inserts the contents of the file as an object into your document so that you may activate it using the application which created it. It will be displayed as an icon." |
| Create a linked object linked to a selected file | "Inserts a picture of the file contents into your document. The picture will be linked to the file so that changes to the file will be reflected in your document." |
| Create a linked object to a file shown as a shortcut icon | "Inserts a Shortcut icon into your document which represents the file. The Shortcut icon will be linked to the original file, so that you can quickly open the original from inside your document." |

- Use the selection's context to decide the format of the new object and the effect of inserting it (an inserted graph can reflect a selected table). Rules for predictable insertion:
  - If the inserted object is not based on the selection, follow the Paste conventions and add or replace the selection by context: in text or list contexts, where the selection is an insertion location, replace the active selection; in unordered or Z-ordered contexts, where the selection is not an insertion point, add the object and use the destination's context to place it.
  - If the new object is automatically connected (linked) to the selection (a graph from selected table data), insert it in addition to the selection and make the inserted object the new selection.
- After inserting an embedded object, activate it for editing. If the user inserts a linked object, do not activate it.

### Other Techniques for Inserting Objects
- Insert Object covers all registered OLE objects. Add commands for common types as menu items or toolbar buttons or other controls that do the same more efficiently. Figure 11.8: toolbar buttons: Insert drawing (new blank drawing object) and Insert graph (a graph using the selected table's values).

### Displaying Objects
- The container controls whether an object shows as content or as an icon, but asks the object to draw itself. In content form an object may look the same as native objects (Figure 11.9: a compound document with an OLE linked object and an OLE embedded object, no visible difference).
- Optionally add a Show Objects command that draws a solid border one pixel wide in the window text colour around the extent of each embedded object, and a dotted border around linked objects (Figure 11.10).
- If the container cannot guarantee that a linked object is up to date (failed automatic update, or a manual link), draw the dotted border in the system grayed text colour to suggest it is out of date.
- Draw the border around a container's first-level objects only, not nested ones.
- If the borders are not enough, add other distinctions, clearly different from every standard visual state and different for embedded and linked objects.
- With Display As Icon, show the object's type icon unless the user changes it. A linked icon also carries the shortcut graphic. If no icon is registered, use the system-generated icon.
- An icon has a label. For an embedded object use, by availability: the object's name if it has a human-readable name (such as a filename without extension); else its registered short type name (Picture, Worksheet); else its registered full type name (a bitmap image, a Microsoft Excel Worksheet); else "Document".
- A linked object shown as an icon is labelled with the source filename as in the file system, preceded by "Shortcut to" (for example "Shortcut to Annual Report"), without the path. Avoid showing the extension unless the user chose to or the type is unregistered. The system formats the name with GetIconOfFile.
- For a link to part of a document, label the same way, and consider adding a trailing part of the link path (moniker) to tell links to different parts of one file apart: everything from the end of the path back to the last or next to last delimiter. OLE apps use the exclamation point (!) for a data range, but other delimiters may occur. Use only valid filename characters in the added text so the name still works if the shortcut icon is moved to a folder or the desktop.

### Selecting Objects
- An embedded or linked object follows its container's selection behaviour and look; the container supplies the object's selection appearance. Figure 11.11: a linked drawing of a horn selected as part of a contiguous selection.
- When individually selected, show the object with handles for its content view (Figure 11.12: a selected OLE linked object with handles). For linked objects overlay the shortcut graphic on the lower left corner of the content view. If the window has a status bar showing messages, show how to activate the object (Table 11.3 later; Table 11.6 in the source).
- An object shown as an icon uses the same selection look as selected icons in folders and on the desktop (Figure 11.13).

### Accessing Commands for Selected Objects
- The container always shows the commands that apply to its objects. When an object is selected as part of a larger native selection, enable commands that apply to the selection as a whole. When the object alone is selected, enable only commands for that object.
- The container gets the object's commands from the registry and shows them in the menus it supplies. With a menu bar, put the selected object's commands on a submenu of the Edit menu, or on a separate menu. Use the object's name as the item text. If you use the short type name, add the word "Object" (for example "Worksheet Object"); for a linked object use the short type name preceded by "Linked" (for example "Linked Worksheet Object"). Figure 11.14: Edit menu items "Links..." and "Linked Worksheet Object" with a submenu of Open and Properties.
- Make the first letter of "Object" (or its localised form) the access key. When no object is selected, show the command as just "Object" and disable it.
- Provide a pop-up menu for a selected object (mouse button 2), with commands for the object as a unit of content: transfer commands and the object's registered commands, each as an individual menu item (not cascading). The object's name or "Object" need not appear in the items. Figure 11.15: pop-up menu for an embedded picture: Cut, Copy, Delete, Properties and its commands.
- Include a Properties command in both the drop-down and the pop-up menu. State-dependent commands are allowed: a media object with Play and Rewind disables Rewind at the start of the media.
- If an object's type is not registered, still provide the commands that apply to it as content: transfer commands, alignment commands, and Edit and Properties. Choosing Edit shows the system message box (Figure 11.41, the application-unavailable message) which leads to a dialog to choose applications that can work with the type or convert it.
- You can support operations from the selection look; for example, resizing with the handles you supply. Resizing an OLE object scales its presentation, since no other operation such as cropping can be applied by the container.

### Activating Objects
- Selecting gives access to commands for the whole object; activating gives access to the object's internal content. There are two models: outside-in and inside-out.

### Outside-in Activation
- The user must choose an explicit activation command. Clicking or other selection on an already selected object only reselects it. The command is usually the default one, such as Edit or Play; double-click or a shortcut key may do the same. Most containers use this model: it makes selection easy and avoids accidentally activating objects whose code is slow to load and unload.
- Show the standard pointer (northwest arrow) over a selected but inactive outside-in object, so it reads as one opaque object. When active, the object's application shows the pointer suited to its content. Use the registry to find the object's activation command.

### Inside-out Activation
- Interaction is direct: the object is active as the pointer moves over it, so it looks like native data and is directly interactive. Use it for objects that benefit from direct interaction or where activation barely affects performance or resources.
- It needs closer cooperation: when the user starts a selection in an inside-out object, the container must clear its own selection. The object controls the pointer over its extent and responds at once. To select the whole object the user selects its border or another handle that the object or container provides; the container can support techniques such as region selection that select the object.
- Embedded objects default to outside-in. A type can register that it supports inside-out activation (OLEMISC_INSIDEOUT) and prefers it (OLEMISC_ACTIVATEWHENVISIBLE) in a MiscStatus subkey under CLSID.

### Container Control of Activation
- The container decides how component objects activate: let inside-out objects handle events directly or step in and activate only on explicit action. This holds whatever the object registered. Choose a style that fits the container's purpose and its native activation style so objects blend in.
- Always activate content objects of the same type consistently. Four container activation methods:

| Activation method | When to use |
|---|---|
| Outside-in throughout | Most common; containers that often embed large OLE objects and treat them as whole units. Because many OLE objects are not yet inside-out capable, most compound document editors use outside-in throughout for uniformity. |
| Inside-out throughout | Containers will eventually blend embedded objects with native data so the distinction dissolves; more feasible as more objects support inside-out. |
| Outside-in plus inside-out preferred objects | Outside-in for large foreign embeddings, with some inside-out-preferred objects acting like native ones (OLEMISC_ACTIVATEWHENVISIBLE). Example: form control objects as inside-out native data, larger spreadsheet and chart objects as outside-in. |
| Switch between inside-out throughout and outside-in throughout | Visual programming and form layout tools with design and run modes: outside-in throughout when designing, inside-out throughout when running. |

### OLE Visual Editing of OLE Embedded Objects
- Editing an object's content in its place is OLE visual editing.
- Unless both container and object support inside-out, the user activates an embedded object by selecting it and choosing Edit from a drop-down or pop-up menu. Shortcuts: make Edit the default operation so double-click activates; pressing ENTER can also activate. (Earlier guidance suggested ALT+ENTER if ENTER was taken; that is now the recommended shortcut for Properties. Instead support the pop-up menu shortcut key, so the user can pick the command from the pop-up menu.)
- When activated, the object's interface for its content blends into the container's. The object can show frame adornments (row or column headers, handles, scroll bars) outside its extent and temporarily cover neighbouring material. Its application can add items to existing drop-down menus or replace whole menus, and add toolbars, status bars, palette windows and pop-up menus for selected content.
- The amount of blending depends on the object. Some objects need much support and change the container's interface a lot; fine-grained objects that look like native parts of the container may need no change. The container always decides how far the object's interface blends, whatever the object wants. A container with its own interface for an object may suppress the object's interface.
- Figure 11.16: an embedded worksheet active inside a document: a formula bar and column headers appear and the table is surrounded by a hatched border.
- When activating, avoid changing the view and position of the rest of the content. Scrolling the window to keep content in place can distract the user, as the active object shifts down for a new toolbar and back up on deactivation. An exception is when activation exposes an area where the container has nothing to show; even then you may draw a visible region or fill matching the background outside the container's visible edge so the presentation stays stable.
- Activation does not change the title bar. Always show the top-level container's name (when a worksheet in a document is activated, the title still shows the document). Give access to the worksheet's name through property sheets for embedded objects.
- A container may hold multiply nested embedded objects, but only one level is active at a time. Figure 11.17: an active worksheet containing a graph; clicking the graph only selects it within the worksheet. Activating the graph (its Edit command) gives OLE visual editing and shows the graph's menus in the document's menu bar (Figure 11.18). Only the currently active object's interface and the topmost container's are shown; intervening parent objects do not stay visibly active.
- An embedded object should support visual editing at any view magnification, since the container's view can be scaled freely. If it cannot support visual editing at the container's current scale, or the container does not support it, open the object into a separate window.
- For any interaction outside the active object's extent (selecting or activating another object), deactivate the current object and give focus to the new one. This also applies to an object nested in the active one.
- The embedded object's application should also let the user deactivate with ESC, after which it is the container's selected object. If the object uses ESC all the time, SHIFT+ESC deactivates.
- Edits to an active object become part of the container immediately and automatically, like native data. Do not show an "Update changes?" message box on deactivation. The user can still abandon changes to the whole container if the top container has a command that asks to save or discard changes to its file. Embedded objects take part in the undo stack of the window where they are active.
- Edit is the usual activating command but others work too: Play on a video clip can show commands such as Rewind, Stop and Fast Forward; Play is then a form of visual editing.

### The Active Hatched Border
- If the container lets the embedded object change its interface, the active object's application draws a hatched border around itself to show the extent of the visual editing context (Figure 11.19). For example, if the object puts its menus in the top container's menu bar, show the active hatched border. The container must grant the object's request to show menus.
- If the object's menus are not in the menu bar (it needed none, or the container refused), or the container's interface otherwise accommodates the object, the hatched border is not needed.
- The hatched pattern is made of 45-degree diagonal lines.
- The active object looks as best suits its editing: frame adornments, gridlines, handles and other aids. The hatched border is part of the object's territory, so the active object chooses the pointer over it.
- A click in the hatched pattern (not on a handle) is treated as a click just inside the edge of the active object. The hatched area is a hot zone that prevents accidental deactivation and makes it easier to select content.

### Menu Integration
- A classification separates menus into primary container menu, workspace menu and active object menus, so the interface changes predictably as objects activate or deactivate.

### Primary Container Menu
- The topmost or primary container in a primary window controls its work area. If it has a menu bar, it supplies at least one menu with commands that apply to the container as a whole. For document file objects use a File menu (Open, Save, Print). Always show the primary container menu, whichever object is active. Figure 11.20: menu bar with File, Edit, View, Insert, Format, Help; File is the primary container menu and the others are active object menus.

### Workspace Menu
- An MDI-style application also has a workspace menu (usually "Window") with commands to manage the document windows. Like the primary container menu, always show it whatever object is active (Figure 11.21).

### Active Object Menus
- Active objects define menus on the primary container's menu bar that act on their content. Put commands for moving, deleting, searching and replacing, creating new items, applying tools and styles, and Help there. They apply only within the object. If no embedded object is active but the window is, the primary container counts as the active object.
- An active object's menus typically take most of the menu bar. Keep the same order and grouping as when the object opens in its own window. Avoid naming active object menus File or Window, which containers use.
- Objects that use direct manipulation only need no active object menus and need not change the menu bar.
- An active object can show a View menu, but only with commands that apply to the object. If the container needs its document-level or window-level viewing commands while an object is active, put them on a menu that stands for the primary container window's pop-up menu and on the Window menu, if present.
- Selected objects within an active object follow the same rules as a primary container with a selected embedded object: show the selected object's registered commands as submenus or separate menus.
- An active object also defines and shows pop-up menus for its content, with commands for any selection in it (Figure 11.22: pop-up menu for a selection inside an active bitmap: Inverse, Zoom In, Delete, Properties).

### Keyboard Interface Integration
- Integrate access keys and shortcut keys along with the menus.

### Access Keys
- Access keys of the primary container's menu, active objects' menus and MDI workspace menus must be unique:
  - use the first letter of the primary container menu as its access key (usually "F" for File); use "W" for a workspace's Window menu; localised versions use the right equivalent;
  - give active embedded objects' menu titles access letters other than those used by the primary container and workspace menus (an object that once was a standalone document already avoids them);
  - make unique access keys for an object's registered commands, and avoid letters likely to be access keys of common container commands such as Cut, Copy, Paste, Delete and Properties.
- If a letter is still duplicated, pressing ALT+letter cycles through the matches, selecting the next each time; the user presses ENTER to carry out the selected command. This is standard menu behaviour.

### Shortcut Keys
- Primary containers and active objects follow the guide's shortcut key rules. Avoid shortcut keys for active objects that the container is likely to use. Include the standard editing and transfer keys (Cut, Copy, Paste) but avoid File menu or system-assigned keys. A selected object's commands cannot register shortcut keys.
- If a container and an active object share a key, the active object takes the event: its application processes it directly. If it does not use it, the container may. This applies at every level of nesting.
- The user directs a key by where the focus is: activating an object sends keys to it; deactivating (selecting in the container outside the object) sends keys to the container. Activation, not selection, lets an object receive keyboard events, except for inside-out objects, where selection activates.

### Toolbars, Frame Adornments, and Palette Windows
- Menus are easy to integrate because they are confined and conventional. Toolbars, frame adornments (Figure 11.23: toolbar, ruler, ribbon, status bar) and palette windows vary more, so use a replacement strategy: show and remove them as whole sets, not individual controls, like menu titles.
- When activated, the object asks the container for an area to post its tools. The container decides to: replace its own tool(s) with the object's if the area is taken; add the object's tool(s) if the area is free; or refuse to show them (the least desirable).
- Toolbars, frame adornments and palette windows are basically the same interfaces and differ in location and degree of shared control. Locate by scope, in four places (Figure 11.24):

| Location | Description |
|---|---|
| Object frame | Object-specific controls (a table header, a local coordinate ruler) directly next to the object for tightly coupled interaction. An object such as a spreadsheet can include scroll bars if its content passes its frame. |
| Pane frame | View-specific controls at the pane level; rulers and viewing tools are common. |
| Document (primary container) window frame | Tools for the whole document (or documents in an MDI window) just inside any edge of the primary window frame; ribbons, drawing tools and status lines are common. |
| Windowed | Tools in a palette window the user places as desired; it usually floats above the primary window and other windows it belongs to. |

- Avoid placing tool areas where the view shifts up and down as tool areas of different sizes show and hide when different objects activate.
- Container tool areas can stay visible while an object is active, so using them can reactivate the container, which decides whether to activate or leave the object active. If an active object's toolbar buttons stand for primary container or workspace commands (Save, Print, Open), disable them.
- When the user resizes or scrolls the container area, the active object and its toolbar or adornments in the object frame are clipped like all container content, in the same plane as the object. Even clipped, the visible part can be edited in place and visible adornments work.
- Some containers scroll in fixed steps, which can stop parts of an object being edited in place. Example: a large picture in a worksheet cell, where the sheet scrolls by whole rows; if the picture does not fit in the pane its bottom is clipped and never edited in place. Then the user can open the picture in its own window.
- Window panes clip the adornments of nested embedded objects, but not by the extent of any parent object. Objects at the very edge of the container may show adornments that go beyond its bounds: if the container shows items beyond that edge, show all the adornments; otherwise clip them at the container edge. Do not temporarily move the object in its container just to fit the active object's adornments.
- A pane-level control can be clipped by the primary (or parent, in MDI) window frame, and a primary window adornment or control is clipped by other primary windows.

### Opening OLE Embedded Objects
- Besides editing in place, users can open an embedded object in its own window to see more of it or a different view state. Support it by registering an Open command. Open opens the object in a separate window (Figure 11.25).
- After opening, the container shows the object masked with an "open" hatched pattern (lines at 45 degrees) meaning the object is open in another window (Figure 11.26).
- Title text of the open object's window: "Object Name in Container Name" (for example "Sales Worksheet in Classical CD Review"). Including the container name stresses that the object in the container and in the open window are the same object. This applies only when the user opens the object; when activating for visual editing, do not change the title bar text.
- An open object is another window onto the same object in the container, not a separate application updating the container's document. Reflect edits at once and automatically in the container's object; no update confirmation on exit.
- You may still add an Update Container Filename command in the open window for an explicit update, useful when real-time updates are too slow. When the user closes the open window, automatically update the presentation in the container. Provide "Close & Return To Container Filename" or "Exit & Return To Container Filename" on the File menu in place of Close or Exit (Figure 11.25; the figure shows File menu: Update Classical CD Review, Save Copy As..., Page Setup..., Print... Ctrl+P, Exit & Return to Classical CD Review).
- You may add Import File and similar commands in the open object's window; treat importing a file as any other change to the object.
- Remove file operations such as New or Open in that window, or replace them with commands such as Import, so the object's connection to its container is not broken. The aim is one consistent model: the open object is always the same as the one in the container. Replace Save As with Save Copy As, which shows the Save As dialog but, unlike Save As, does not make the copy the active file.
- When the user opens an object it is the selected object in the container, though the selection may change afterwards. As with any selected embedded object, the container supplies the selection look together with the open look (Figure 11.27: a selected open object with handles).
- Selected and open looks apply only on screen. When printing while an object is open or active, use the presentation form: neither hatched pattern is printed, since neither is content.
- An open object is still a working member of its container: it can be selected or deselected and responds to container commands. Any number of objects can be open at once. When the container window closes, deactivate and close the windows of any open objects.

### Editing an OLE Linked Object
- A linked object can be stored in a place, moved or copied, and has its own properties. Container actions apply to it as a unit: the container supplies Cut, Copy, Delete and Properties, and elements such as handles, drop-down and pop-up menu items and property sheets.
- The container also gives access to the commands that activate the linked object, including those that reach the content it represents. These are the commands registered for the link source's type. Editing a linked object always takes the user back to the link source, so the command is the same as the source's. Example: the menu of a link whose source is an embedded object can have both Open and Edit; Open opens the embedded object as usual; Edit opens the container window of the embedded object and activates it for visual editing.
- Figure 11.28: editing a link source: a bitmap of a horn opened from a document into a Paint window titled "Horns"; changes show in the host document and in every other document with a link to the same part of the "Horns" document. This shows both the power and the danger of links.
- Editing a linked object looks like opening an embedded one (a separate primary window shows the data), but the container does not draw the open hatched pattern, because the source does not live there. The linked object is only a stand-in that lets the source appear in other places; editing it is the same as opening the link source.
- The link source window's title does not use the open-object convention, since the source is independent. The two windows work and close independently. If the source window is already visible, the linked object tells the source to activate, bringing its window to the top of the Z order.
- The container of the linked object still shows messages about opening the link source, for example when the source cannot be accessed.

### Automatic and Manual Updating
- A new link is automatic: when the source changes, the link's picture changes with no extra user input. So do not show an "Update Automatic Links Now?" message box. If an update takes a long time, you may show a progress message box.
- Users can set a link's update property to manual; then they must choose an explicit command to update it. The link can also update as part of the container's "update fields" or "recalc" action or any command that implies refreshing the display.

### Operations and Links
- A linked object's operations come from its container and its source. Container-supplied commands (Cut, Copy, Properties) are handled by the container. Source-registered commands go back to the source: activating a linked object activates its source.
- Sometimes the link shows the result; sometimes the source comes to the top of the Z order. Commands such as Play or Rewind on a link to a sound appear to act on the link in place. If the user chooses a command that changes the link's representation of its source (Edit or Open), the source is exposed and responds.
- A link can play a sound in place but cannot support editing in place. For the source to respond to editing, fully activate the source object with all its containing objects and container. Example: double-clicking a linked object whose default is Edit opens the source (or its container) with the source ready to edit; if already open, its window becomes active, following the usual convention of raising an already-open window. You may scroll or change focus in the window to show the source object for easy use. The source window and the linked object window work and close independently.
- If a link source is in a read-only document, show a message box saying edits cannot be saved to the source file.

### Types and Links
- A linked object holds a cached copy of its source's type as of the last update. When the source's type changes, all links keep the old type and operations until an update or until the source is activated. To avoid a mismatch, when the user chooses a command the linked object compares cached and current types. Same: forward the operation. Different: tell the container, which may either carry out the new type's operation if the old operation is syntactically identical to one registered for the new type, or show a message box if the operation is no longer supported (Figure 11.44). Either way the linked object adopts the source's new type and the container then shows the new type's operations in its menu.

### Link Management
- A linked object's properties: its source's name, its source's type, and its update basis (automatic or manual); with related commands. The container must give access to these: provide a property sheet for all its OLE objects, and optionally a Links dialog for viewing and changing several links at once.

### Accessing Properties of OLE Objects
- The container supplies the interface for an OLE object's properties.

### The Properties Command
- Include a Properties command and property sheets for any OLE objects the container holds. If the container already has Properties for native data, extend it to selected embedded and linked objects. Otherwise add it to the drop-down and pop-up menus for the object's commands, after a menu separator (Figure 11.29: Edit menu with Undo, Repeat, Cut, Copy, Paste, Paste Link, Paste Special..., Links..., Worksheet Object; also the dedicated object menu and the pop-up menu).
- Properties shows a property sheet with the key properties and values of the selected object, organised by category (Figure 11.30: a "Document Properties" sheet with General and View pages).
- Follow the system's property sheet format and this guide. Use the short type name in the title bar; for a linked object precede it with "Linked" (for example "Linked Worksheet").
- Include a General page showing icon, name, type, size and location. Add a Convert command button that opens the type conversion dialog.
- A View page shows properties for view and presentation inside the container: scaling or position, and whether the object shows as content or as an icon. The Display As Icon field has a Change Icon command button to customise the icon (Figure 11.31: Change Icon dialog: Current, Default and From file options, a Browse button, a Label box, OK and Cancel).
- A linked object's property sheet also has a Link page with the main link parameters and commands (Figure 11.32: "Linked To" path, Change Source..., Update Automatically or Manually, Last Update Date and Time, Open Source, Update Now, Break Link, OK, Cancel).
- For a typical link, include the source name, the Update setting (automatic or manual), the Last Update timestamp, and buttons: Break Link (disconnects the selected link); Update Now (forces the link to connect to its source and fetch the latest information); Open Source (opens the link source); Change Source (a dialog like the common Open dialog to name another source).

### The Links Command
- Optionally add a Links command with a dialog to show and manage several links (Figure 11.33). Its list shows the links in the container; each row has the source name, the source's object type (short type name), and automatic or manual. If a source cannot be found, "Unavailable" appears in the update column. Figure shows columns Links, Type, Update, buttons Cancel, Update Now, Open Source, Change Source..., Break Link, and below the list Source, Type, Update (Automatically or Manually) for the selection.
- If the user chooses Links while a linked object is selected, show those links selected in the dialog and scroll so the first selected link is at the top of the list.
- Allow 15 characters for the short type name column, and enough space for the words Automatic and Manual. As the user selects a link, its type, name and update basis show in full at the bottom. The dialog has the same link buttons as the Link page: Break Link, Update Now, Open Source, Change Source.
- Make Open Source the default button when focus is in the list of links. Support double-clicking a list item as a shortcut for opening that link source.
- Change Source shows a version of the Open dialog in which the user picks a file or types a filename. If the entered source does not exist and the user chooses the default button, show the message (Figure 11.34): title Container Name; "The source you entered cannot be found. Do you want to change it?" with Yes and No. If Yes, show the Change Source dialog to correct the string. If No, keep the unparsed display name of the link source until the user links successfully to a newly created object that satisfies the dangling reference. The container may choose to allow only valid links.
- If the user changes a link source or its directory and other links in the container use the same original source, the container may offer to change them too, with the message (Figure 11.35): "The selected link has been changed. This document contains additional links to source name. Do you want to change additional links?" with Yes and No.

### Converting Types
- Users may convert an object's type to edit it with another application. Provide a Convert dialog (Figure 11.36: Current Type "Bitmap Image"; an Object type list; Convert to and Activate as option buttons; Display as icon; OK, Cancel; a Result text line). The user reaches it through a Convert button beside the Type field in the object's property sheet. (Earlier guidance put a Convert command on the object's menu; you may keep it, but the property sheet button is preferred.)
- The dialog shows the object's current type and a list of all possible conversions: all types registered as able to read the object's format. Reverse conversion is not guaranteed. On OK the object converts at once to the new type. If the object is open, the container closes it before converting.
- The application that does the conversion should have minimal UI impact: avoid showing its primary window, but show a progress indicator message box with controls so the user can watch or interrupt.
- If conversion could lose data, the conversion application shows a warning message box saying data will be lost and asks for confirmation before going on. Be as specific as possible about what may be lost (for example "Text properties will not be preserved."). With no loss, no warning.
- The Activate As option changes the type association: the object's type stays but another application handles its activation. It differs from conversion: conversion changes only that object; changing the activation association for one object changes it for all embedded objects of that type. Example: converting a rich-text format document to a text document only affects that document; choosing Activate As so rich-text objects activate as text objects makes all embedded rich-text objects activate that way.
- Text at the bottom of the dialog describes the outcome. Table 11.3 gives the text:

| Function | Resulting text |
|---|---|
| Convert the selected object's type to a new type | "Permanently changes the selected Existing Type Name object to a New Type Name object." |
| ... and display the object as an icon | "Permanently changes the selected Existing Type Name object to a New Type Name object. The object will be displayed as an icon." |
| No type change (selected type equals existing type) | "The New Type Name you selected is the same as the type of the selected object, so its type will not be converted." |
| Change the activation association for the selected object's type | "Every Existing Type Name object will be activated as a New Type Name object, but not be converted to the new type." |
| Change the activation association and display the object as an icon | "Every Existing Type Name object will be activated as a New Type Name object, but converted to the new type. The selected object will be displayed as an icon." (as printed; the source says "but converted", probably "but not converted") |

- Disable Convert for a linked object, because conversion must happen at the link source. Disable Activate As if no types are registered for alternative activation. If the user can neither convert nor change activation, disable the Convert command that opens the dialog.

### Using Handles
- A container shows handles for an embedded or linked object when it is individually selected. When selected but not active, only scaling of the object (its cached metafile) can be supported. If handles show selection but the container does not support scaling, use the hollow form of handles.
- When an embedded object is activated for visual editing it shows its own handles, inside the active hatched pattern (Figure 11.37).
- The meaning of dragging a handle is the embedded object's choice. Recommended: cropping (expose more or less of the content and adjust the viewport). If cropping is inappropriate or impossible, use something that fits the object, or just scale it. If no operation is meaningful but handles are needed to show selection while active, use the hollow handle look.

### Undo Operations for Active and Open Objects
- Recommended model: one undo stack per open window; every reversible action, from embedded objects or the container, goes on the same undo sequence. Choosing Undo from the container's menus or an active object's menus reverses the last undoable action in that window, whether inside or outside the object. If the container has focus and the last action was inside an embedded object, Undo activates that object, reverses the action and leaves it active.
- The same applies to open objects: each open window has its own stack. Actions in an open object are local to its window and must be undone there; even if they update the container they do not add to the container's undo state.
- Running a registered command on a selected, inactive object (or its shortcut) is not reversible and adds nothing to the container's undo stack. For example, opening an object cannot be undone from its container; close its window to remove it.
- Figure 11.38: two windows, Window A (container with an active embedded object) and Window B (an open embedded object); nine actions numbered in time order; the resulting undo stacks are drawn under the windows (OCR unclear, PDF page 353: which numbers fall in Window A and which in Window B cannot be read). The text says active object actions and native data actions in Window A are in one stack, and Window B's actions are in its own separate stack.
- The sequence does not imply an n-level undo; it is a timeline that can be undone at 0, 1 or more levels, depending on what container and object support.
- For one action that spans several windows (such as OLE drag and drop), ideally the user can undo it from the last window involved, since that is where the user's attention is; dragging from Window A to B adds to B's undo thread and undoing reverses the whole operation. The system does not coordinate multi-window undo, so create independent undo actions in each window involved.

### Displaying Messages
- Use these messages for OLE interaction (message boxes and status line messages) in addition to those described earlier. The system supplies most of the message boxes.

### Object Application Messages
- Show these when an object's application is not reachable.

### Object's Application Cannot Run Standalone
- Some objects are meant only as components of a container and are useless opened directly. If the user tries to open or run such an application, show the message box (Figure 11.39): title is the application name; text "Application Name can only be run from within an application that supports Microsoft OLE." with an OK button.

### Object's Application Busy
- The application may be busy printing, waiting at a modal message box, or not responding. Show (Figure 11.40): title Container Name; "This action cannot be completed because Application Name is busy. Choose Switch To to activate Application Name and correct the problem." Buttons: Switch To, Retry, Cancel.

### Object's Application Unavailable
- If the container cannot find the application (type not registered, or the network server holding it is down), show (Figure 11.41): title Container Name; "The application necessary to activate this Object name is unavailable. You can activate it as, or convert it to another type of object." Buttons: Activate As..., Convert..., Cancel.
- Activate As shows the Convert dialog preset with the Activate As option and a list of types the user can associate with activation. Convert shows it with the Convert option set and the list of types to change to. Ideally the application registering a type reads and writes that format without loss. If it cannot keep the original type's information, the application doing the emulation shows a message box warning what it cannot keep, and may let the user convert.
- If the container supports inside-out activation for an object, show this message when the user tries to interact with the object, not when the container opens, so users who only want to view are not interrupted.

### OLE Linked Object Messages
- Show these for situations involving linked objects.

### Link Source Files Unavailable
- When the container asks to update its linked objects (an explicit Update command, or another action such as Recalc forcing it) and some sources are unavailable, show (Figure 11.42): title Container Name; "Some links could not be updated because their sources are presently unavailable." with OK. On OK close the dialog without updating the links.
- Optionally, to let the user change the source, supply your own message box with a Properties button, a Links button, or both. Properties opens the link's property sheet (Figure 11.32) with "Unavailable" in the Update field; the user can use Change Source to find the file or use other link commands. Links shows your Links dialog, same conventions as the property sheet.
- If a command goes to a linked object whose source is unavailable, show a warning (Figure 11.43; the message text is not legible in the OCR). You may supply your own message with a Properties or Links button to change the source. Show the linked object's update status as "Unavailable".

### Link Source Type Changed
- If a source's type changed, this is not yet reflected in the link, and the user chooses a command the new type does not support, show (Figure 11.44): title Container Name; "The link is no longer a Source Type and cannot respond to the verb command. You may choose a different command." with OK. (The figure OCR is partly unreadable.)

### Link Updating
- While links update, show a progress message box (Figure 11.45): title Container Name; "Updating links..."; a progress bar with "70% Complete" (OCR reads "7Q% Complete"); a Stop button. Stop interrupts the update and prevents updating further links.

### Status Line Messages
- Table 11.4: suggested status line messages for the primary container menu (usually File) commands of an opened object:

| Command | Status line message |
|---|---|
| Update Container-Document | Updates the appearance of this Type Name in Container-Document. |
| Close & Return to Container-Document | Closes Object Name and returns to Container-Document. |
| Save Copy As | Saves a copy of Type Name in a separate file. |
| Exit & Return to Container-Document | Exits Object Application and returns to Container-Document. |

- Note: if the open object is in an MDI application with other open documents, the "Exit & Return To" command should simply be "Exit". There is no guarantee that Return To Container-Document succeeds after exiting, because the container might be one of the other documents in that MDI instance.
- Table 11.5: Edit menu status line messages for containers of embedded and linked objects:

| Command | Status line message |
|---|---|
| Paste Object Name | Inserts the content of the Clipboard as Object Name. |
| Paste Special | Inserts the content of the Clipboard with format options. |
| Paste Link [to Object Name] | Inserts a link to Object Name. |
| Paste Shortcut [to Object Name] | Inserts a shortcut icon to Object Name. |
| Insert Object | Inserts a new object. |
| [Linked] Object Name [Object] | Applies the following commands to Object Name. |
| [Linked] Object Name [Object] Command | Varies based on command. |
| [Linked] Object Name [Object] Properties | Allows properties of Object Name to be viewed or modified. |
| Links | Allows links to be viewed, updated, opened, or removed. |

- Object Name may be the object's short type name or its filename (a note marks it with a dagger).
- Table 11.6: other status messages:

| Command | Status line message |
|---|---|
| Show Objects | Displays the borders around objects (toggle). |
| Select Object (when the user selects an object) | Double-click or press ENTER to Default Command Object Name. |

- The default command stored in the registry contains an ampersand and the access key indicator; strip them before showing the verb on the status line.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| w95-11-01 | Content, not the managing application, holds the user's attention; data keeps view and edit ability in any container. | adopt | Show embedded content in place, editable where it sits. | principles, app-shell |
| w95-11-02 | Embedded objects (full copy with own editing) and linked objects (stand-in for another object), nested to any depth with the same interaction model. | adapt | Embedded block and linked block are two content block types; same behaviour at every nesting level. | card, panel |
| w95-11-03 | Paste gives the most complete form (embed) unless the container takes it as native, partial or transformed data. | adapt | Paste of a rich item inserts it as a block; plain text inserts as text. | interaction |
| w95-11-04 | The Paste command names the result: Paste Filename for a whole file, Paste Short Type Name for a part (Paste Worksheet); bare Paste means native data. | adopt | Paste menu item label changes with the clipboard content. | menu |
| w95-11-05 | Provide Paste Special so the user picks native data, embedded or linked object. | adopt | Paste Special dialog lists formats; first entry is the one Paste uses. | popover-dialog, menu |
| w95-11-06 | Paste Special format list: full type name first, then native forms; prefix "Linked" for a linked object; native forms begin with the destination app name; initial selection matches Paste. | adopt | List order and initial selection as stated. | popover-dialog |
| w95-11-07 | Paste Special has Paste and Paste link option buttons, a Display as icon check box, and a Result section with a picture and text; use the Table 11.1 texts. | adapt | A result line under the list that updates as options change; texts reworded per writing page, labels keep Paste, Paste link, Display as icon. | popover-dialog, checkbox-radio |
| w95-11-08 | Optional Paste Link ("Paste Link to Latest Sales") and Paste Shortcut and Create Shortcut commands where links or icons are common. | adopt | Menu items named with "to" and the object name. | menu |
| w95-11-09 | Support drag and drop for creating embedded or linked objects; the container interprets the drag from source format and its own default. | adopt | Dragging an item into a container embeds or moves it by the container's default. | interaction |
| w95-11-10 | A nondefault drag shows a pop-up at drop with choices such as Move Here, Copy Here, Link Here, Link Short Type Name Here, Create Shortcut Here, Cancel. | adopt | Drop menu with those verbs on a secondary-button drag. | menu, interaction |
| w95-11-11 | The default drop result is content presentation, not an icon; Create Shortcut Here makes an icon; objects that cannot show content show an icon. | adopt | Content by default, icon on request or when content is not available. | interaction, icons |
| w95-11-12 | Data moved to the desktop becomes a scrap, a link becomes a shortcut icon; a scrap dropped into a container is integrated as if from its original source. | leave | outside the desktop-only scope: moving data to the operating-system desktop and folders (OLE transfer protocol). | - |
| w95-11-13 | Insert Object goes on the Insert menu, or the Edit menu if there is no Insert menu; it opens a dialog with Create new, Create from file, an Object type list, Display as icon, and a Result section. | adopt | Insert menu item opens that dialog. | menu, popover-dialog |
| w95-11-14 | Create from file replaces the type list with a path text box (starting at the current directory) and Browse; the file type decides the object type; a Link check box appears only for Create from file. | adopt | Swap the list for a path field and Browse button; Link only for existing files. | popover-dialog, text-field, checkbox-radio |
| w95-11-15 | A linked object shown as an icon carries a link symbol over the icon; a non-OLE file inserts only as an icon (a package); support embedding for all your own types. | adapt | Icon with a link badge (icon plus word plus colour); unknown file types show as an icon block. | icons, status-label |
| w95-11-16 | Use Table 11.2 Result texts for the Insert Object dialog. | adapt | Outcome sentence under the dialog, reworded to plain writing. | popover-dialog, writing |
| w95-11-17 | Inserting replaces the selection in text and list contexts, adds an object in unordered contexts, and for an object tied to the selection (graph from a table) adds it and selects the new object. | adopt | Insert rules by context. | interaction |
| w95-11-18 | Activate an inserted embedded object for editing; do not activate an inserted linked object. | adopt | New block opens in edit state; a link block does not. | interaction |
| w95-11-19 | Offer extra insert commands for common types as menu items or toolbar buttons (Insert drawing, Insert graph from the selected table). | adopt | Toolbar buttons with tooltips for frequent inserts. | top-bar, tooltip |
| w95-11-20 | The container controls content or icon presentation; embedded objects can look identical to native ones. | adopt | Embedded blocks use the same tokens as native content. | surface |
| w95-11-21 | Optional Show Objects command draws a solid 1 pixel border in window text colour around embedded objects and a dotted one around linked objects. | adapt | A toggle that outlines blocks with a 1 px border token: solid for embedded, dashed for linked, not colour alone. | surface, shape |
| w95-11-22 | An out-of-date linked object gets a dotted border in the system grayed text colour; borders go on first-level objects only. | adapt | Dashed outline plus a word label "Out of date" and an icon; first-level blocks only. | status-label, shape |
| w95-11-23 | Extra distinctions for embedded and linked objects must differ from all standard visual states and from each other. | adopt | No reuse of selected or focus looks for embedded or linked marks. | surface |
| w95-11-24 | Icon presentation uses the type icon unless changed, plus the shortcut graphic for links; fall back to a system icon. | adopt | Type icon with link badge; generic icon fallback. | icons |
| w95-11-25 | Icon label order for embedded objects: name, short type name, full type name, "Document". | adopt | Label fallback chain as stated. | icons, writing |
| w95-11-26 | A linked icon is labelled "Shortcut to" plus the source filename, no path, no extension unless shown by preference. | adopt | Label as stated. | icons, writing |
| w95-11-27 | For a link to part of a file, add the tail of the link path (using valid filename characters) to tell links to one file apart. | adapt | Add the range or section name after the file name. | icons, writing |
| w95-11-28 | Embedded and linked objects follow the container's selection behaviour and look; handles on an individually selected object; link shortcut graphic at its lower left corner. | adapt | Standard selection style with resize handles; the link badge sits at the bottom left. | surface, interaction |
| w95-11-29 | A selected object shows how to activate it in the status bar. | adopt | Status text: "Double-click or press Enter to Edit". | inline-message |
| w95-11-30 | An icon object uses the same selection look as icons in folders. | adopt | Same selected state as list and grid icons. | surface |
| w95-11-31 | Commands: selection as a whole enables container commands; a lone selected object enables only its own; the object's commands come from its type. | adopt | Menu items enable per selection scope. | menu |
| w95-11-32 | Object commands go on a submenu of Edit or a separate menu, named by the object's name; short type name plus "Object"; "Linked" prefix for links; "Object" access key; disabled "Object" with no selection. | adapt | Menu item reads "Worksheet Object" or "Linked Worksheet Object"; disabled and generic when nothing is selected. | menu |
| w95-11-33 | A pop-up menu for the selected object lists transfer commands and the object's own commands as flat items, with Properties. | adopt | Flat context menu with Properties last. | menu |
| w95-11-34 | Commands may depend on state (Rewind disabled at the start). | adopt | Disabled items stay visible and dimmed (Apple: reference/apple-desktop/2009-menus.md). | menu |
| w95-11-35 | For an unregistered type, still offer transfer, alignment, Edit and Properties; Edit explains the missing application. | adopt | Show a dialog that explains and offers to pick an app or convert. | messages, popover-dialog |
| w95-11-36 | Resizing a selected OLE object scales its presentation; no cropping by the container. | adopt | Resize handles scale the block. | interaction |
| w95-11-37 | Outside-in activation: selection first, then an explicit command (Edit, Play) or a shortcut (double-click, key); clicking a selected object only reselects it. | adopt | Click selects; double-click or Enter activates. | interaction |
| w95-11-38 | An inactive selected outside-in object shows the standard arrow pointer. | adopt | Default pointer on inert selected blocks. | interaction |
| w95-11-39 | Inside-out activation: the object is active as the pointer enters; the user selects the whole object through its border or a handle; the container clears its own selection when the user starts one inside. | adapt | Interactive embedded controls respond at once; a thin frame selects the whole block. | interaction |
| w95-11-40 | The object's registry flags state whether it can and prefers inside-out. | leave | outside the desktop-only scope: OLE registry flags (OLEMISC_INSIDEOUT, OLEMISC_ACTIVATEWHENVISIBLE). | - |
| w95-11-41 | The container decides activation style, consistent for objects of one type, whatever the object prefers; four methods (outside-in throughout, inside-out throughout, mixed, design/run switch). | adopt | One activation style per block type, chosen by the page. | interaction |
| w95-11-42 | Edit in place: double-click or Enter activates Edit; the object's interface blends into the container's; the container decides the degree. | adapt | Inline editing inside the block, with toolbar and menu items merged into the page's own bar. | top-bar, interaction |
| w95-11-43 | Do not scroll or shift the surrounding content on activation; if an area is exposed, fill it to match the background. | adopt | Activation never reflows the page; toolbar space is reserved. | layout |
| w95-11-44 | Activation does not change the title bar; keep the top-level container's name; the object's name is in its property sheet. | adopt | Page title stays on the document. | page-header, top-bar |
| w95-11-45 | Only one nesting level is active; intervening parents do not stay visibly active; the parent chain is not shown as active. | adopt | Show only the active block's tools and the top-level tools. | interaction |
| w95-11-46 | An embedded object supports visual editing at any magnification, otherwise open it in a separate window. | adapt | Offer an Open command that edits it in a larger panel when inline editing does not fit. | panel |
| w95-11-47 | Deactivate on interaction outside the active object, and on ESC (SHIFT+ESC if the object uses ESC). | adopt | Escape or click outside leaves edit state. | interaction |
| w95-11-48 | Edits are applied at once with no "Update changes?" box; the top container may still ask to save or discard. | adopt | Auto-apply edits; only the document asks to save. | messages |
| w95-11-49 | Other activating commands such as Play show their own control set (Rewind, Stop, Fast Forward). | adopt | Play shows a transport control row. | button |
| w95-11-50 | Draw a hatched border of 45-degree diagonal lines around an active object only when its interface blends into the container's; the border is a hot zone that avoids accidental deactivation. | adapt | A 2 px outline in the focus token around the active block (not hatched, not colour only), with a labelled "Editing" tag; clicks on the frame count as inside. | surface, accessibility |
| w95-11-51 | Menu classes: primary container menu (File), workspace menu (Window), active object menus; the first two always show. | adopt | File and Window menus stay fixed; object menus swap in. | menu, top-bar |
| w95-11-52 | Active object menus hold content commands (move, delete, find and replace, new items, tools, styles, Help); keep the standalone order; avoid File and Window names. | adopt | Object menus follow their standalone order and never reuse File or Window. | menu |
| w95-11-53 | Objects that only use direct manipulation need no menus. | adopt | No menu swap for such blocks. | menu |
| w95-11-54 | An active object's View menu has only object commands; container viewing commands move to the container's pop-up and Window menu. | adopt | View menu content follows the active scope. | menu |
| w95-11-55 | A selected object inside an active object shows its registered commands as submenus or separate menus; an active object defines pop-up menus for its content. | adopt | Nested context menus follow the same rules. | menu |
| w95-11-56 | Access keys: container menu first letter (F for File, W for Window); active object menus use other letters; object commands avoid keys of Cut, Copy, Paste, Delete, Properties; duplicates cycle with ALT+letter and ENTER confirms. | adapt | Unique underlined access letters per menu where the page uses access keys; ALT plus letter cycles duplicates and Enter confirms. | menu, accessibility |
| w95-11-57 | Shortcut keys: standard edit keys only; avoid File or system keys; objects cannot register shortcuts for selected commands; the active object takes a shared key first, then the container. | adopt | Focus decides where a key goes; the inner active block gets the first chance. | interaction |
| w95-11-58 | Replace whole sets of toolbars, adornments and palettes, not individual controls. | adopt | Swap a whole toolbar for the object's. | top-bar |
| w95-11-59 | The container may replace, add, or (worst) refuse the object's tools. | adopt | Add when free, replace when occupied. | top-bar |
| w95-11-60 | Tools sit in one of four places by scope: object frame, pane frame, document window frame, windowed palette. | adapt | Block header, pane header, page toolbar, floating panel. | panel, top-bar |
| w95-11-61 | Avoid layouts that shift the view as different tool areas show and hide. | adopt | Reserve toolbar height. | layout |
| w95-11-62 | Container tools stay available while an object is active; interacting with them can reactivate the container; disable object toolbar buttons that duplicate container commands (Save, Print, Open). | adopt | Disabled duplicates; container tools remain usable. | top-bar, button |
| w95-11-63 | An active object and its tools in the object frame are clipped with the container when resized or scrolled and remain editable. | adopt | Clipped inside the scroll area. | layout |
| w95-11-64 | If scroll steps stop part of an object being edited, the user can open it in its own window. | adapt | Open in a larger panel. | panel |
| w95-11-65 | Panes clip nested objects' adornments but not by parent extents; do not move an object just to fit adornments; adornments at the container edge are shown or clipped by the container's behaviour. | adopt | Clip at the page edge, never move the block. | layout |
| w95-11-66 | Open Command: opens the embedded object in a separate window onto the same object; the container shows a 45-degree "open" hatched mask over the object. | adapt | Open in a panel or tab; the original block shows a "Open in another view" placeholder with icon and word. | panel, status-label |
| w95-11-67 | Open window title: "Object Name in Container Name"; do not change the title on in-place activation. | adopt | Title format as stated. | page-header |
| w95-11-68 | Edits in an open object reflect at once; no update confirmation; optional "Update Container Filename"; automatic update on close; File menu has "Close & Return To Container Filename" in place of Close. | adopt | Same wording and behaviour. | menu, messages |
| w95-11-69 | Allow Import File in an open object; remove or replace New and Open; replace Save As with Save Copy As, which does not make the copy active. | adopt | File menu as stated. | menu |
| w95-11-70 | The opened object is selected in the container, with selection look plus open look. | adopt | Both states shown together. | surface |
| w95-11-71 | Selected and open looks are display-only: never print them. | adopt | Print styles drop outlines and masks. | accessibility |
| w95-11-72 | An open object stays a working member of its container; any number can be open; closing the container closes their windows. | adopt | Closing the document closes its open views. | tabs |
| w95-11-73 | A container gives Cut, Copy, Delete, Properties, handles, menus and property sheets for linked objects; linked objects offer the source type's commands. | adopt | Same commands for linked blocks plus the source's. | menu |
| w95-11-74 | Editing a linked object takes the user to the link source (Open and Edit differ for embedded sources); the container shows no open hatch for a link; the source window is independent and raised if already open. | adopt | Edit link opens the source in its own view; reuse the open view. | tabs, interaction |
| w95-11-75 | The container shows messages when the link source cannot be opened. | adopt | Message states the cause and how to change the source. | messages |
| w95-11-76 | Links are automatic by default, with no "Update Automatic Links Now?" box; show a progress box if it takes long; manual links need an explicit Update command or a recalc. | adopt | Automatic by default; progress only when slow. | progress, messages |
| w95-11-77 | Container commands run in the container; source-registered commands go to the source; Play and Rewind seem to act in place; Edit and Open expose the source; show a message if the source is read-only. | adopt | Same split. | menu, messages |
| w95-11-78 | Linked objects cache the source type; compare on each command; use the new type's equivalent command or show a message; then adopt the new type. | adopt | Refresh type on mismatch. | messages |
| w95-11-79 | The container provides a property sheet for all OLE objects, optionally a Links dialog. | adopt | Properties panel plus a Links dialog. | panel, popover-dialog |
| w95-11-80 | Properties goes on the object's drop-down and pop-up menu after a separator, or reuses the container's own Properties. | adopt | Last item after a divider. | menu, divider |
| w95-11-81 | Property sheet title: short type name, "Linked" prefix for links; General page: icon, name, type, size, location, Convert button; View page: scaling, position, content or icon with Change Icon button; Link page for links. | adopt | Tabs General, View, Link in a dialog. | popover-dialog, tabs |
| w95-11-82 | The Change Icon dialog: Current, Default, From file with Browse, and Label. | adopt | Dialog with those fields. | popover-dialog, form |
| w95-11-83 | Link page: source name, Update Automatically or Manually, Last Update date and time, and buttons Break Link, Update Now, Open Source, Change Source. | adopt | Fields and buttons as stated. | form, button |
| w95-11-84 | Links dialog: a list with source name, short type name and Automatic or Manual; "Unavailable" when not found; selected links shown; Open Source default button in the list; double-click opens the source; 15 characters for the type column. | adapt | A table with those columns; middle truncation; status shown as icon plus word (Unavailable). | data-table, status-label |
| w95-11-85 | Change Source opens an Open dialog; a missing source gets "The source you entered cannot be found. Do you want to change it?" (Yes, No); No keeps the unparsed name as a dangling reference. | adapt | Field-level error with a message and a fix action; keep the entered text. | messages, text-field |
| w95-11-86 | Offer to change other links with the same source after one changes (Yes, No). | adopt | Confirmation dialog as worded. | popover-dialog |
| w95-11-87 | The Convert dialog with Convert to and Activate as, a type list, Display as icon, and an outcome line; reached by a Convert button beside the Type field; close an open object first. | adopt | Dialog from the property sheet. | popover-dialog |
| w95-11-88 | Convert runs with minimal UI, a progress message box with a way to interrupt; warn specifically before any data loss; no warning without loss. | adopt | Progress with Cancel; specific loss warning. | progress, messages |
| w95-11-89 | Activate As changes the association for all objects of the type; Convert changes only the selected object; use Table 11.3 outcome texts. | adapt | Outcome sentence below the list, plain wording. | popover-dialog, writing |
| w95-11-90 | Disable Convert for a linked object; disable Activate As with no alternatives; disable the Convert command if neither works. | adopt | Disabled with a reason. | menu |
| w95-11-91 | Handles on a selected, inactive object only scale it; use hollow handles if scaling is not supported; an active object shows its own handles inside the hatched border; the drag meaning is the object's, preferably cropping. | adapt | Solid handles scale; hollow handles when fixed; crop where it makes sense. | interaction |
| w95-11-92 | One undo stack per open window, shared by container and embedded object actions; Undo from the container activates the object and keeps it active. | adopt | One undo history per view. | interaction, menu |
| w95-11-93 | Actions in an open object stay in its window's stack; running a command on an inactive object (such as Open) is not undoable. | adopt | Same split. | interaction |
| w95-11-94 | A multi-window action ideally undoes from the last window involved; where unsupported, make independent undo actions in each window. | adapt | Make each window undo its own part; Apple: reference/apple-foundations/undo-and-redo.md says label Undo items with the action. | menu |
| w95-11-95 | Message "can only be run from within an application that supports Microsoft OLE" for components that cannot run standalone. | adapt | Generic "can only be opened from inside another app" message. | messages |
| w95-11-96 | Busy message with Switch To, Retry, Cancel. | adopt | Dialog as worded. | messages, button |
| w95-11-97 | Unavailable-application message with Activate As..., Convert..., Cancel; show it only on interaction for inside-out objects, not when the container opens. | adopt | Message on first interaction only. | messages |
| w95-11-98 | Link source unavailable: "Some links could not be updated because their sources are presently unavailable." OK closes without updating; optional Properties and Links buttons; a command on an unavailable link warns and shows status Unavailable. | adopt | Message with Links button; Unavailable status. | messages, status-label |
| w95-11-99 | Link source type changed: "The link is no longer a Source Type and cannot respond to the verb command. You may choose a different command." | adopt | Message as stated. | messages |
| w95-11-100 | Link updating shows a progress message with a percentage and a Stop button that halts further updates. | adopt | Progress dialog with percentage and Stop. | progress |
| w95-11-101 | Status line messages for the File commands of an open object (Update, Close & Return, Save Copy As, Exit & Return); use plain Exit in MDI apps with other documents. | adopt | Hint text under or in the bar as stated. | inline-message |
| w95-11-102 | Status line messages for the Edit menu commands (Paste, Paste Special, Paste Link, Paste Shortcut, Insert Object, object commands, Properties, Links). | adopt | Hint text as stated. | inline-message |
| w95-11-103 | Status messages for Show Objects and Select Object ("Double-click or press ENTER to Default Command Object Name"); strip the ampersand from the stored verb. | adopt | Hint text as stated, without the access key mark. | inline-message |
| w95-11-104 | Register OLE verbs, type names, MiscStatus and shortcut keys through the OLE and registry interfaces. | leave | outside the desktop-only scope: OLE programming interfaces and registry entries. | - |
