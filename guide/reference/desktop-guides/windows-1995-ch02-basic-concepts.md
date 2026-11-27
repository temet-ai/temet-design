---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: The Windows Interface Guidelines for Software Design: Chapter 2 Basic Concepts
document: windows-1995
chapters:
  - Chapter 2 Basic Concepts
source: https://aresluna.org/ui-style-guides/Windows/The%20Windows%20Interface%20Guidelines%20for%20Software%20Design%20(1995).pdf
pages: PDF pages 39-44 (printed pages 17-22)
read: in full
---

# Chapter 2 Basic Concepts (Windows 1995)

## What it covers
The chapter defines data-centred design and the object model Windows uses for its interface: objects have properties, operations and relationships, are composed of other objects, and persist. Sections in order: Data-Centered Design, Objects as Metaphor (Object Characteristics, Relationships, Composition, Persistence), Putting Theory into Practice. Real title: Basic Concepts.

## Principles
- Data-centred design: the user browses for data and edits it directly instead of first finding an editor or application; the commands and tools to work with the data appear automatically.
- The interface uses objects as its metaphor: any unit of information (cells, paragraphs, characters, circles, documents) is an object.
- Consistent interaction at every level of composition gives complex results from a small set of conventions.
- Objects persist in their state unless changed or destroyed; the interface should preserve data and view state automatically where it can.
- Object-based design does not guarantee usability; it still needs a user-centred process.

## Rules and values
### Data-Centered Design
- Design the interface so a user can browse for data and edit it directly, without locating an editor or application first.
- As the user interacts with data, the commands and tools for the data or its view become available automatically.
- A "document" is the common unit of data used in tasks and exchanged between users; the term is not limited to word-processor or spreadsheet output and stresses data over application.

### Objects as Metaphor
- Provide an understandable, consistent framework for users, not confounded by the underlying technology.
- Objects describe not only files and icons but any unit of information, including cells, paragraphs, characters, circles, and the documents they sit in.

### Object Characteristics
- Properties: characteristics or attributes (colour, size, modification date) that define appearance or state; they include internal or operational state, such as a spelling option that suggests alternatives.
- Operations: things that can be done with or to an object (move, copy); expose them through commands and direct manipulation among other mechanisms.
- Relationships: objects exist in the context of other objects, which affects their look and behaviour; kinds are collections, constraints, composites.

### Relationships
- Collection: the simplest relationship, objects in a set share an aspect (a query result, a multiple selection); it allows operations on a set.
- Constraint: changing one object in the set affects another (text streaming in a text box, layers in a drawing, page organisation of a document).
- Composite: when an aggregation is significant enough to be an object with its own properties and operations (a range of cells, a paragraph, a grouped set of drawing objects).
- Containment: a container is where other objects exist (text in a document, documents in a folder). A container may add or suppress properties or operations of an object in it, controls access to its content and what kind of object it accepts; this affects transfers between containers.
- These aspects all contribute to an object's type; objects of a common type have similar traits and behaviours.

### Composition
- Objects are compositions of other objects; most tasks can be defined as a specialised combination of relationships between objects (a text document is text, paragraphs and footnotes; a table is cells; a chart is an organisation of graphics).
- Make user interaction with objects as consistent as possible at any level; a small basic set of conventions then supports complex constructions.
- Modelling tasks by composition encourages modular, component-oriented design so objects can be adapted or recombined.

### Persistence
- Objects persist unless changed or destroyed (writing with a pen needs no command to preserve the ink).
- Explicit save actions are still appropriate, but consider preserving data automatically.
- Preserve view state (cursor position, scroll position, window size and location) so it is restored when an object's view reopens.

### Putting Theory into Practice
- Start with a thorough understanding of users' objectives and tasks.
- During task analysis identify the objects used, the behaviour and characteristics that differentiate each kind, their relationships to each other and to the user, the actions performed and on which objects, and the state or attributes each object must preserve, display and allow editing.
- Define how each object is presented: as an icon or as data elements in a form.
- Use icons primarily for composite or container objects that need to be opened into their own windows.
- Present attribute or state information typically as properties of the object, most often with property sheets.
- Map behaviours and operations to kinds of interaction (menu commands, direct manipulation, or both) and make them accessible when the object is selected.
- Redesigning a Windows 3.1 application need not be a complete overhaul: start by adding contextual interfaces (pop-up menus, property sheets, OLE drag and drop) and by following the title bar and icon recommendations.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| w95-02-01 | Let the user browse for data and edit it directly rather than first choosing an application. | adapt | Each record, report or file opens in place with its own commands; no tool picker first. | principles, layout |
| w95-02-02 | Make the commands and tools for data appear automatically when the user works with it. | adopt | Toolbar and menu items enable and disable with the selection. | interaction, menu |
| w95-02-03 | Treat every unit of information (cell, paragraph, character, shape, document) as an object with properties, operations and relationships. | adopt | Component pages name the object, its properties and its actions. | principles, interaction |
| w95-02-04 | Show properties as the visible and internal state of an object, not only its look. | adopt | | panel, form |
| w95-02-05 | Expose operations through commands and direct manipulation. | adopt | | interaction, menu |
| w95-02-06 | Model collections: a set of objects sharing an aspect (a query result, a multiple selection) receives operations as a set. | adopt | | interaction, data-table |
| w95-02-07 | Model constraints: changing one object affects another (text flow, layers, page layout). | adopt | | interaction |
| w95-02-08 | Model composites: a significant aggregation becomes an object with its own properties and operations (a cell range, a paragraph, a group). | adopt | | interaction |
| w95-02-09 | A container may add or suppress an object's properties and operations and control what it accepts; consider this when moving objects between containers. | adopt | | interaction |
| w95-02-10 | Give objects of a type similar traits and behaviours. | adopt | | principles, interaction |
| w95-02-11 | Build tasks as compositions of objects with the same interaction conventions at every level; keep the design modular. | adopt | | principles, layout |
| w95-02-12 | Preserve data automatically where possible, while still allowing explicit save. | adopt | Autosave drafts with a visible saved state. | interaction, form |
| w95-02-13 | Preserve and restore view state: cursor position, scroll position, window size and location. | adapt | Restore scroll position, selection and panel sizes when a page reopens; window frame is the operating system's. | interaction, app-shell |
| w95-02-14 | In task analysis, identify the objects, their kinds, relationships, actions, and the state each must preserve, display and allow editing. | adopt | | principles |
| w95-02-15 | Present an object as an icon or as data elements in a form. | adopt | | icons, form |
| w95-02-16 | Use icons mainly for composite or container objects that open into their own windows. | adapt | Icons mark objects that open to a page or panel; plain data stays as text. | icons |
| w95-02-17 | Show attribute and state information as properties of the object, usually in a property sheet. | adapt | A properties panel (inspector) beside the content, or a dialog opened from the object. | panel, popover-dialog |
| w95-02-18 | Map behaviours to menu commands, direct manipulation or both, and make them available when the object is selected. | adopt | | menu, interaction |
| w95-02-19 | Migrate an old application step by step: add pop-up menus, property sheets and drag and drop, and update title bars and icons. | leave | outside the desktop-only scope: migration of Windows 3.1 applications; OLE drag and drop is a programming interface | - |
