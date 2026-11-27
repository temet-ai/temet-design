---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: "Microsoft Windows User Experience: Chapter 3 Basic Concepts"
document: windows-1999
chapters:
  - "Chapter 3 Basic Concepts"
source: https://aresluna.org/ui-style-guides/Windows/Windows%20User%20Experience%20%E2%80%93%C2%A0Official%20Guidelines%20for%20User%20Interface%20Developers%20and%20Designers%20(1999).pdf
pages: PDF pages 62-67 (printed pages 41-45; the chapter title page is PDF page 63, printed 41)
read: in full
---

# Chapter 3 Basic Concepts (Windows 1999)

## What it covers
The chapter defines data-centered design and the object model the Windows interface uses: objects, their properties, operations and relationships. Sections in order: Data-Centered Design; Objects as Metaphor (Object Characteristics, Relationships, Composition, Persistence); Putting Theory into Practice. The real title is "Basic Concepts".

## Principles
- Data-centered design: the user browses for data and edits it directly instead of first finding an editor or application; the commands and tools for the data become available automatically as the user works with it.
- Focus on data and tasks, not on applications and how they interact. A "document" is any common unit of data.
- Objects are the model: any unit of information (cells, paragraphs, characters, circles, documents), not only files and icons.
- Objects have properties, operations and relationships; consistent interaction with objects at all levels gives complex constructions from a small set of conventions.
- Objects persist in one state unless changed or destroyed, so preserve data and view state automatically where appropriate.
- Using objects does not guarantee usability; a user-centered process does.

## Rules and values
### Data-Centered Design
- Support a model where users browse for data and edit it directly, without first locating an editor.
- As the user interacts with data, make the corresponding commands and tools for the data or the view of it available automatically.
- "Document" names a unit of data used in tasks and exchanged between users; it is not limited to word-processor or spreadsheet output.

### Objects as Metaphor
- The design model uses an object metaphor: a representation of how people interpret and interact with the world. Objects are any unit of information, including cells, paragraphs, characters, circles and the documents they reside in.

### Object Characteristics
- Properties: attributes that define appearance or state (colour, size, modification date); also internal or operational capability (for example a spelling option that suggests alternatives).
- Operations: things done with or to an object (move, copy); exposed through commands, direct manipulation and other mechanisms.
- Relationships: objects exist in the context of other objects, and context affects appearance and function. Common kinds: collections, constraints, composites.

### Relationships
- Collection: objects in a set share a common aspect (query results, a multiple selection); it lets operations apply to a set.
- Constraint: a stronger relationship in which changing one object affects another (how a text box shows text, how a drawing application layers objects, how a word processor organises pages).
- Composite: an aggregation significant enough to be an object with its own properties and operations (a range of cells, a paragraph, a group of drawing objects).
- Containment: a container holds other objects (text in a document, documents in a folder). A container often influences the behaviour of its content: it may add or suppress properties or operations, controls access to its content and the type of object it accepts; this can affect the results of transferring objects between containers.
- All these aspects contribute to an object's type, a descriptive way of classifying objects; objects of a common type have similar traits and behaviours.

### Composition
- Objects are composed of other objects; define most tasks as specialised combinations or relationships between objects (a document is text, paragraphs, footnotes; a table is cells; a chart is an organisation of graphics).
- Define user interaction with objects consistently at all levels to build complex constructions from a small, basic set of conventions.
- Modelling tasks by composition encourages modular, component-oriented design; objects can be adapted or recombined.

### Persistence
- Objects persist in one state unless changed or destroyed; writing with a pen preserves the ink without a command. This is the long-term direction for objects in the interface.
- Explicit user actions to preserve data are still appropriate, but identify when to preserve data automatically.
- Preserve view-state information (cursor position, scroll position, window size and location) so it can be restored when the object's view is reopened.

### Putting Theory into Practice
- Start with a thorough understanding of users' objectives and tasks. In task analysis identify: the basic components or objects used; the behaviour and characteristics that differentiate each kind of object; relationships of objects to each other and to the user; the actions, the objects they apply to, and the state or attributes each object must preserve, display and allow to be edited.
- Then design the interfaces for the identified objects: define how they are presented, either as icons or as data elements in a form.
- Use icons primarily to represent composite or container objects that need to be opened in separate windows.
- Present attribute or state information as properties of the associated object, usually in property sheets.
- Map behaviours and operations (menu commands, direct manipulation) to specific kinds of interaction and make them available when the user selects an object.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| w99-03-01 | Let users browse for data and edit it directly, without first finding an editor or application. | adapt | Open an item in place or in its own page; the page shows the tools for that item. | principles, tool-page |
| w99-03-02 | The commands and tools for the data (or its view) appear automatically when the user works with it. | adopt | Contextual toolbars and menus follow the selection. | menu, top-bar, tool-page |
| w99-03-03 | Model the interface as objects (any unit of information) with properties, operations and relationships. | adopt | Each page type names its objects, their properties and their operations. | principles, overview |
| w99-03-04 | Expose an object's operations through commands and direct manipulation. | adopt | | interaction, menu |
| w99-03-05 | A collection is a set of objects sharing an aspect (query results, multiple selection); operations apply to the set. | adopt | | data-table, interaction |
| w99-03-06 | A constraint relationship means changing one object affects another; show that dependency. | adopt | | interaction |
| w99-03-07 | A composite is an object with its own properties and operations (range of cells, paragraph, group). | adopt | | interaction |
| w99-03-08 | A container may add or suppress properties and operations of its contents and controls what it accepts; this affects transfers. | adopt | | interaction |
| w99-03-09 | Objects of a common type behave and look alike. | adopt | | principles, status-label |
| w99-03-10 | Define interaction with objects consistently at every level so a small set of conventions builds complex constructions. | adopt | | principles, interaction |
| w99-03-11 | Model tasks by composition for modular, component-oriented, recombinable design. | adopt | Components compose into patterns; patterns are not forked per page. | principles, overview |
| w99-03-12 | Preserve data automatically where appropriate; keep explicit save where needed. | adapt | Autosave with a visible saved state, per reference/apple-foundations/file-management.md: work is always preserved unless cancelled or deleted. | tool-page, status-label |
| w99-03-13 | Preserve view state (cursor position, scroll position, window size and location) and restore it on reopening. | adapt | Restore scroll position, selection and open tabs; window size and location belong to the host window, not the page. | interaction, tool-page |
| w99-03-14 | In task analysis identify objects, differentiating behaviours, relationships, actions and per-object state to preserve, display and edit. | adopt | Page writers list these for every pattern. | principles |
| w99-03-15 | Use icons mainly for composite or container objects that open in separate windows. | adapt | Icons in navigation and lists mark containers that open to their own page. | icons, nav-item |
| w99-03-16 | Present attribute and state information as properties of the object, usually in property sheets. | adapt | A properties panel or inspector for the selected object. | panel, form |
| w99-03-17 | Map operations (menu commands, direct manipulation) to specific interactions and make them available when the object is selected. | adopt | | menu, interaction |
