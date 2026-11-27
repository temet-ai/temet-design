---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: 2007 Microsoft Office System User Interface Design Guidelines: Contextual Tabs (Optional)
document: office-2006
chapters:
  - Contextual Tabs (Optional)
source: https://aresluna.org/ui-style-guides/Windows%20Office/2007%20Microsoft%20Office%20System%20User%20Interface%20Design%20Guidelines%20(2006).pdf
pages: PDF pages 89-93 (printed pages 89-93)
read: in full
---

# Contextual Tabs (Optional) (Office 2007 UI guidelines)

## What it covers
Contextual Tabs hold controls that only work with a specific selected object (a picture, chart, table or shape). They
appear when a relevant object is selected and disappear when it is not. The chapter has these sections: Requirements for
Contextual Tabs, Selecting Contextual Tabs When Inserting a New Object, Showing Contextual Tabs After Selecting an
Existing Object, Contextual Tab Labels and Best Practices for Contextual Tabs.

## Principles
- The controls used most often are always on the Ribbon; object-specific controls appear only when the object is
  selected.
- Selecting an existing object must not move the user off the tab they are on; inserting a new object takes them to its
  tab.
- Core-tab controls are not repeated on contextual tabs; the Quick Access Toolbar and the Mini Toolbar supply the common
  ones.

## Rules and values
### Contextual Tabs (Optional)
- Example: the Picture Tools contextual tab appears only when a picture is selected and disappears when it is not.
- Figure 89.1 (A, B): the Ribbon without and with the Picture Tools contextual tab.

### Requirements for Contextual Tabs
- Contextual Tabs are OPTIONAL. If implemented, the rules in this chapter are REQUIRED, and all nine required elements
  MUST also be implemented (Application Menu, Ribbon, Tabs, Groups, Controls, Ribbon Resizing, Quick Access Toolbar,
  Visual Appearance, Keyboard Access).

### Selecting Contextual Tabs When Inserting a New Object
- All requirements in Requirements for Tabs also apply to Contextual Tabs.
- If the controls for an object type do not fit comfortably in one Contextual Tab, they SHOULD be organised into several
  Contextual Tabs for that type. (Figure: Table Tools has two Contextual Tabs, Design and Layout.)
- If Contextual Tabs exist for an object, they MUST be selected when a new object is inserted, if the new object is
  selected or has keyboard focus after insertion.
- If more than one Contextual Tab is available for the object, the leftmost one MUST be selected.
- Once displayed, Contextual Tabs MUST behave in every way like normal tabs. (Figure: the Table Tools tabs are still
  available after the Home tab is selected.)
- Contextual Tabs MUST disappear when the object is no longer selected.
- The leftmost ("Home") tab MUST be selected when the object is no longer selected and the Contextual Tabs disappear. The
  tab last selected MUST NOT be selected.
- If more than one object type with Contextual Tabs can be selected at once, all relevant Contextual Tabs MUST be shown
  at the same time. (Figure: Picture Tools and Table Contextual Tabs both shown when a picture inside a table is
  selected.)

### Showing Contextual Tabs After Selecting an Existing Object
- Contextual Tabs MUST be available when the user selects an existing object, but MUST NOT become selected. The
  currently selected tab MUST stay selected. This differs from inserting a new object. (Figure: Picture Tools is
  available when a picture is selected but Home stays selected.)
- Contextual Tabs MUST NOT be selected automatically when an existing object is selected. Users MUST click the
  Contextual Tab to select it. (Figure: the user clicked the Format Contextual Tab, so it is selected.)
- Contextual Tabs SHOULD be selected when a user double-clicks an existing object.
- If a Contextual Tab is selected when the user deselects and reselects the same object (or type of object) without any
  other action, the Contextual Tabs SHOULD be reselected. This is the only case in which selecting an existing object may
  select a Contextual Tab.

### Contextual Tab Labels
- Contextual Tabs MUST have a label in the application title bar. Without a custom title bar, the label MUST be displayed
  in the space below the title bar (see Visual Appearance).
- The label MUST extend the entire width of the Contextual Tabs for the object. (Figure: the "Chart Tools" shading spans
  all three Contextual Tabs.)
- Labels MUST be left aligned and SHOULD be named "[Object] Tools".
- Labels MUST NOT display icons.
- Labels SHOULD have a unique colour for each object. (Figure: red for the Picture Tools label, yellow for Table Tools.)
- Clicking the label SHOULD take the user to the first tab in that Contextual Tab set.
- Double-clicking the label SHOULD act as double-clicking elsewhere on the title bar and SHOULD restore down or maximise
  the application window.

### Best Practices for Contextual Tabs
- The number of Contextual Tabs for an object SHOULD vary with its controls: objects with many controls SHOULD have two or
  more, objects with few SHOULD have one.
- Keep the number per object as small as possible; whenever possible use one Contextual Tab for all of an object's
  controls, so users do not have to remember which tab holds a control and use is more efficient.
- Controls on core tabs SHOULD NOT be repeated on Contextual Tabs. Example: Bold, Italic and Highlight are on Home but
  not on the Table Tools tabs in Word. The Quick Access Toolbar and Mini Toolbar help users reach the controls they need
  while Contextual Tabs show.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| o06-08-01 | Controls that only work on a selected object appear in contextual tabs that show only when that object is selected | adopt | | tabs, tool-page |
| o06-08-02 | Contextual tabs follow every rule for ordinary tabs | adopt | | tabs |
| o06-08-03 | If an object's controls do not fit one tab, split them over several contextual tabs | adopt | | tabs |
| o06-08-04 | Contextual tabs are selected when a new object is inserted and selected | adopt | | tabs, interaction |
| o06-08-05 | If there are several, the leftmost contextual tab is selected | adopt | | tabs |
| o06-08-06 | Once shown, contextual tabs behave like normal tabs | adopt | | tabs |
| o06-08-07 | Contextual tabs disappear when the object is no longer selected | adopt | | tabs |
| o06-08-08 | After they disappear, the first tab is selected, not the last-used one | adopt | | tabs |
| o06-08-09 | If several object types with contextual tabs are selected at once, all their tabs show | adopt | | tabs |
| o06-08-10 | Selecting an existing object makes its contextual tabs available without selecting them | adopt | | tabs, interaction |
| o06-08-11 | Contextual tabs are not selected automatically when an existing object is selected | adopt | | tabs |
| o06-08-12 | Double-clicking an existing object selects its contextual tab | adopt | | tabs, interaction |
| o06-08-13 | Deselecting and reselecting the same object restores the selected contextual tab | adopt | | tabs |
| o06-08-14 | Each contextual tab set has a label in the title bar, or below it without a custom title bar | adapt | A label above the tab set in the top bar | tabs, top-bar |
| o06-08-15 | The label spans the full width of the object's contextual tabs | adopt | | tabs |
| o06-08-16 | Labels are left aligned and named "[Object] Tools" | adapt | Left aligned, named for the object in plain words, such as "Picture tools" | tabs, writing |
| o06-08-17 | Labels have no icons | adopt | | tabs |
| o06-08-18 | Each object's label has its own colour | adapt | A colour from the colour-blind-safe set, always with the object's name as text so colour never carries the meaning alone | colour, accessibility, tabs |
| o06-08-19 | Clicking the label goes to the first tab of that set | adopt | | tabs, interaction |
| o06-08-20 | Double-clicking the label restores or maximises the window | leave | outside the desktop-only scope: operating-system window management | - |
| o06-08-21 | The number of contextual tabs varies with the object's control count | adopt | | tabs |
| o06-08-22 | Keep contextual tabs per object few; one where possible | adopt | | tabs |
| o06-08-23 | Do not repeat core-tab controls on contextual tabs | adopt | | tabs |
