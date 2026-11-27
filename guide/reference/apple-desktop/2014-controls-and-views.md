---
session_id:
  - 0324ba22-5562-49e1-9882-8a51a75e26ba
title: "OS X Human Interface Guidelines (2014): Controls and Views"
document: OS X Human Interface Guidelines (2014)
source: https://aresluna.org/ui-style-guides/Apple%20Mac/OS%20X%20Human%20Interface%20Guidelines%20%282014%29.pdf
pdf_pages: "175-233"
printed_pages: "175-233"
chapters: [About Controls and Views, Buttons, Menu Controls, Selection Controls, Indicator Controls, Text Controls, Content Views, Infrequently Used Controls]
read: in full
guide_pages: [interaction, layout, typography, spacing, top-bar, button, checkbox-radio, menu, writing, select, form, data-table, icons, accessibility, tool-page, popover-dialog, tooltip, tabs, shape, page-header, images, text-field, progress, motion, status-label, inline-message, app-shell, panel, divider, surface, card]
---

# OS X Human Interface Guidelines (2014): Controls and Views

## Chapter structure

Part V of the 2014 guide, "Controls and Views", opens with a contents page (PDF 175) and eight chapters. "About
Controls and Views" gives the general rules (sizes, spacing, system font) and Table 36-1, the control styles made for
the window frame (toolbar and bottom bar). "Buttons" covers push button, radio buttons, checkbox, gradient button,
disclosure triangle, disclosure button, scope button and the Help button. "Menu Controls" covers pop-up menu, Action
menu, Share, scrolling list, command pop-down menu and combination box. "Selection Controls" covers segmented control,
slider, path control, colour well, image well, date picker and stepper. "Indicator Controls" covers the three progress
indicators and the three level indicators. "Text Controls" covers static text, text input, token and search fields.
"Content Views" covers popover, table view, column (browser) view, split view, tab view and group box. "Infrequently
Used Controls" covers bevel, round and icon buttons and the placard.

Each control gets a one-line definition, a screenshot of the control, an "API Note" box naming the AppKit class, a
bullet list of what the control is ("A push button: ..."), then bold imperative rules each followed by a short
explanation and often a screenshot from an Apple app. "Important" boxes say where a control may be placed. Two
measured figures appear: the bevel button (32 x 32 icon, 58 x 57 button) and the icon button (32 x 32 icon, 53 x 53
hit target).

## Rules

### About Controls and Views

#### Use AppKit Controls and Views Correctly

- All AppKit controls and views have a standard appearance for most uses; some have an alternate appearance for the
  window frame or for a vibrant context (sidebar, Notification Center widget).
- Avoid mixing control sizes in the same view. Many controls come in three sizes: regular, small and mini. In most
  cases use regular-size controls in windows. When space is at a premium (a panel, within a pane) use small or, less
  often, mini. Avoid mixing sizes in the same window.
- In general, avoid resizing controls vertically. Most controls are fixed vertically for each size; resizing them can
  change the control style.
- Use the system font and the proper text size within a control (a regular-size control uses the regular system font).
- Use the proper spacing between controls. Evenly spaced controls are more attractive and easier to use. Follow the
  layout guides for spacing between controls and between elements and window edges; Auto Layout keeps the layout when
  the window resizes or text changes length (for example in localization).

#### Some Controls Can Be Used in the Window Frame

Table 36-1, control and style combinations designed for window-frame areas (toolbar or bottom bar):

| Control (API name) | Style |
|---|---|
| Round textured button (NSButton) | NSTexturedRoundedBezelStyle |
| Textured rounded segmented control (NSSegmentedControl) | NSSegmentStyleTexturedRounded |
| Textured rounded segmented control (NSSegmentedControl) | NSSegmentStyleSeparated |
| Round textured pop-up menu (NSPopUpButton, PopUp) | NSTexturedRoundedBezelStyle |
| Round textured pop-down menu (NSPopUpButton, PopDown) | NSTexturedRoundedBezelStyle |
| Search bar (NSSearchField) | Not applicable (correct style used automatically) |

- The textured rounded pop-up style can place an Action menu in a toolbar.
- Don't use the window frame-specific control styles in the window body; they use inactive and other appearances that
  don't harmonise with standard controls.
- Don't use window-body controls or styles in the window frame. For a freestanding full-colour toolbar icon button use
  NSToolbarItem.
- A bottom bar (not typical) may use window-frame controls.

### Buttons

#### Push Button

- A push button performs an app-specific action. It is for the window body only; always contains text, never an
  image; is white unless it is the default button in a dialog; may open another window to complete its operation.
- Use a push button in the window body for an instantaneous action, such as Print or Delete.
- Avoid using a push button to mimic other controls: don't use it to indicate a state (use a checkbox); don't use it
  as a label (use static text); avoid associating a menu with a push button.
- Use enough space between buttons so users can click a specific one easily. Place a button that leads to a dangerous
  or destructive action (Delete) far enough from safe buttons that users are unlikely to click it by accident.
- Avoid displaying an image in a standard push button; it contains text that describes the action.
- Use a verb or verb phrase and title-style capitalization for the title (Save, Close, Print, Delete, Change
  Password). Name a button that acts on one setting or entity as specifically as possible ("Choose Picture..." over
  "Choose..."). Don't include "now" in the title.
- Add an ellipsis to the title if the button immediately opens another window, dialog or app to perform its action.
- Resize a button's width to fit its title; otherwise the end caps clip the text. The height is fixed for each size.
- In general, don't use a static text label to introduce a push button; describe the action in the title instead.

#### Radio Buttons

- A group of radio buttons shows a set of mutually exclusive but related choices. Window body only; not dynamic (the
  content and label don't change with context); no custom text or images.
- Use a group of radio buttons when the user can choose only one.
- Use checkboxes when the user can choose more than one. For a single on-off setting, don't use a single radio button;
  use a checkbox.
- Consider a pop-up menu for more than five items. A group works best with at least two and at most about five items.
- Don't use a radio button to start an action; use a push button. A radio choice may change the app's state (enable
  dependent settings).
- Give each radio button a text label that describes its choice, in sentence-style capitalization. Introduce the group
  with a label that describes the choices.
- In a horizontal group, make the space between each pair consistent: measure the longest label and use that
  measurement. Align the baseline of the introductory label with the baseline of the first button's label.

#### Checkbox

- A checkbox describes a state, action or value that is on or off. Window body only; no custom text or images.
- Use a checkbox for a choice between two opposite states, actions or values.
- Use radio buttons, not checkboxes, when users can choose only one.
- Use alignment to show how checkboxes relate: independent settings left-aligned in a group; a choice that enables
  further related choices shown as a hierarchy, with dependent checkboxes indented and inactive until the parent is
  selected (the Date & Time Clock pane example).
- Give each checkbox a label that clearly implies two opposite states. If no unambiguous label exists, use a pair of
  radio buttons. Sentence-style capitalization, unless the label is the title of another capitalized element. Provide
  a label that introduces the group; align its baseline with the first checkbox label.
- If appropriate, display a dash inside a checkbox: the selection represents more than one state (mixed), as a dash
  does in a menu.
- In general, arrange checkboxes in a column; vertical arrangement makes states easier to tell apart.

#### Gradient Button

- A gradient button performs an instantaneous action related to a view, such as a source list. It can behave as a
  push button, toggle or pop-up menu; it contains only images, no text.
- Use it for functions directly related to a source list or other view (browser, column view). Its tie to the view
  means it needs little label.
- When possible, use system-provided images (Action, Add) because their meaning is familiar.

#### Disclosure Triangle

- A disclosure triangle shows information or functionality tied to the primary information in a window. Closed
  (pointing right) by default; when clicked it points down and the extra information shows.
- Use it to give a simple default view with more detail on demand: to reveal more in a dialog with a minimal and an
  expanded state (hiding explanation most users don't need), or to reveal subordinate items in a hierarchical list.
- Supply a label for a disclosure triangle in a dialog. The label says what is shown or hidden and changes with the
  triangle's position ("Show advanced settings" closed, "Hide advanced settings" open).
- Don't use a disclosure triangle for additional choices tied to a specific control; use a disclosure button.

#### Disclosure Button

- A disclosure button expands a dialog or panel to show a wider range of choices for a specific selection control. It
  contains a small triangle, points down when closed; when clicked the window expands and it points up.
- Use it for additional options closely related to a specific list of choices.
- Don't use it for additional information or functionality, or for subordinate items in a list; use a disclosure
  triangle.
- Place it close to the control it relates to (TextEdit's beside the Save As field).

#### Scope Button

- A scope button sets the scope of an operation such as a search, or defines scoping criteria. Use only in scope bars
  and related filter rows, never in the window frame or elsewhere in the window body.
- Two styles: recessed and round rectangle. Both usually contain text, but can contain images.
- Use a recessed scope button for types, groups or locations users pick to narrow a search (Finder's This Mac,
  Shared).
- Use a round rectangle scope button to save a set of search criteria and to change or set criteria.
- For an image in a scope button, consider system images first; custom icons follow the toolbar icon guidance.

#### The Help Button

- The Help button opens app-specific help. It is always a clear, circular button, one size, with the standard
  question mark. It opens Help Viewer to a top-level page or a page for the context of the button.
- Don't create a custom button to perform the function of the standard Help button.
- In dialogs (including preferences windows) and drawers it can sit in either bottom corner. In a dialog with OK and
  Cancel (or other dismiss buttons), put it in the lower-left corner, vertically aligned with the buttons. In a dialog
  without dismiss buttons, such as a preferences window, put it in the lower-right corner.

### Menu Controls

#### Pop-Up Menu

- A pop-up menu presents a list of mutually exclusive choices in a dialog or window (window body only). It has a
  double-arrow indicator; contains nouns (things) or adjectives (states or attributes), not verbs (commands); shows a
  checkmark left of the current value when open.
- It behaves like other menus: press to open, drag to choose; the chosen item flashes briefly and shows in the closed
  menu. Moving outside without releasing keeps the current value; an exploratory press doesn't select a new value.
- Use a pop-up menu for up to 12 mutually exclusive choices that users don't need to see all the time.
- Consider it as an alternative to other selection controls, for example replacing six or more radio buttons to save
  space.
- Use it for things or states; for commands (verbs) use a pull-down menu. Use title-style capitalization for each item.
- In general, provide an introductory label to the left (in left-to-right scripts), in sentence-style capitalization.
- Avoid adding a submenu to an item; submenus hide choices and are physically hard to use.
- Avoid a variable number of items; users must be able to rely on the contents staying the same.
- For a large number of items, consider a scrolling list; if space allows, use a scrolling list for more than 12
  items.
- Don't use a pop-up menu when more than one simultaneous selection is appropriate (bold and italic); use checkboxes or
  a pull-down menu with checkmarks.
- In rare cases include a command that affects the menu's own contents (Add Printer); put such commands at the bottom,
  below a separator. A newly added item becomes the default selection.
- Make all pop-up menus in a stack the same width, whatever their contents.

#### Action Menu

- An Action menu is a pop-up menu that works as an app-wide contextual menu; it may sit in the window frame or body. It
  shows the system Action image and the downward arrow, and has no label.
- Use it as a visible shortcut to a handful of useful commands: the advantage of a contextual menu without being
  hidden. In a toolbar it can replace an app-wide contextual menu (Finder).
- Don't create a custom version of the Action image.
- Follow the contextual menu guidelines for its contents: every item is also available as a menu command; avoid
  showing keyboard shortcuts.
- Use an Action menu at the bottom of a list (list view, source list) for commands on items in the list; use a gradient
  button to provide it there.
- Avoid placing an Action menu anywhere else in the window body. It needs a visible tie to a context (a list or a
  toolbar); it can't replace a window-wide Control-click contextual menu, because its position implies it applies to
  that area.

#### Share

- A Share menu is a pop-up menu listing app extensions and system services (AirDrop) for sharing content, opened by the
  Share button. Use it in a window-frame area.
- The Share button shows the system Share image and no label. Don't create a custom version of the Share image.
- API detail (NSImageNameShareTemplate, act on mouse down) is there.

#### Scrolling List

- A scrolling list is a single-column rectangular view of any height that scrolls; it follows the user's scroll
  direction setting.
- Use it for an arbitrarily large number of items. It isn't directly editable, but you can add editing to let users
  add items.
- In general, don't use a scrolling list for choices in a limited range; it may hide part of the range. Use a pop-up
  menu.
- Insert an ellipsis in the middle of an item too long to fit, keeping its distinctive beginning and end.
- Consider a striped background to help users scan a long list of similar items.
- In general, provide an introductory label.

#### Command Pop-Down Menu

- A command pop-down menu gives pull-down menu function inside a window. Closed, it always shows the same text (the
  menu title); it has a single downward arrow, can show checkmarks beside all active selections, and opens when users
  click anywhere in it.
- It should contain between 3 and 12 commands; items need not be mutually exclusive.
- In general, don't supply an introductory label; the control's text says what is in it.

#### Combination Box

- A combo box is a text field combined with a drop-down list. Closed by default, the field empty or showing a default.
  Typing an item in the list, or its first characters, highlights that item when the list opens. A typed item is not
  added to the permanent list.
- Use it to combine picking from a list with the freedom to enter a custom item.
- List only items users can choose singly; no multiple selection.
- Display a meaningful default selection (not necessarily the first item) that hints at the hidden choices. Introduce
  it with a label.
- Don't extend the right edge of the list beyond the right edge of the arrow box; truncate long items.
- Display the most likely choices, even though users can enter their own (Safari's minimum font size).

### Selection Controls

#### Segmented Control

- A segmented control is a linear set of two or more segments, each a button (window body; a toolbar version is in
  Table 36-1). It contains images or text, not both; segments act as radio buttons or checkboxes.
- Use it for a few closely related choices that affect a selected object, or to change views or panes. A view-changer
  segmented control looks like a tab view control but behaves differently.
- Don't use it to add or delete objects in a source list or split view; use a gradient button in the body, or a
  toolbar control in a bottom bar.
- Make every segment the same width; different widths suggest different behaviour or importance.
- Use a noun or short noun phrase in title-style capitalization in each segment. A text segmented control probably
  needs no introductory label.
- Use system images where possible; custom images imitate their clarity and simple lines. Custom image sizes: regular
  17 x 15 px, small 14 x 13 px, mini 12 x 11 px.
- With image segments, you can put a text label below the control.

#### Slider

- A slider picks from a continuous range. Linear or circular. A linear slider's thumb is directional or round; a round
  thumb without tick marks is tinted by default. A circular slider has a dimple dragged clockwise or anticlockwise; its
  tick marks are evenly spaced dots.
- Use a slider for fine-grained adjustment across a range; it supports live feedback, so users see the effect while
  dragging (Dock size).
- Ensure the slider moves as users expect, whatever the scroll direction setting: a vertical volume slider moves up for
  louder.
- In general, use a directional thumb on a linear slider with tick marks (the point shows the value) and a round thumb
  without tick marks.
- In general, label at least the starting and ending values of a linear slider with tick marks, in numbers or words.
  Label interior marks when users can't deduce their values from position (Energy Saver).
- Give the slider an introductory label that says what it changes.
- Match the slider style to the values it represents (a linear slider for a range from 3 minutes to Never).
- Display tick marks when users need the scale or specific values; omit them when the exact values don't matter (Dock
  size and magnification).

#### Path Control

- A path control shows the file-system path of the selected item. Three styles, all for the window body: standard,
  navigation bar, pop up. All show text with app, folder and document icons. The pop-up style lists every location in
  the path plus a Choose item.
- When the path is too long, folder names between the first and last location are hidden.
- Use it to show the location in a way that is not overly technical, and to let users retrace their steps.
- Use a path control only when necessary; few apps need Finder-style browsing.

#### Color Well

- A colour well shows the current colour of the selected object and, when clicked, opens the Colors window. A window
  may contain several colour wells.

#### Image Well

- An image well is a drag-and-drop target for an icon or image (account picture).
- Some image wells must always hold an image. If users can clear one, provide the standard Edit menu commands and
  Clipboard support for its contents.

#### Date Picker

- Two styles: textual (a text field, or a text field with a stepper) and graphical (a calendar or clock).
- Use a date picker for setting time and date in a window.
- Choose the style that suits the app: text and stepper when space is tight and users enter specific dates and times;
  graphical when users browse days in a calendar or a clock face suits the UI.

#### Stepper

- A stepper (little arrows) increments or decrements a value and sits near a text field showing the current value; the
  field may or may not be editable.

### Indicator Controls

#### Progress Indicators

- Progress indicators show the status of a lengthy operation; window body only.
- Put progress indicators in consistent locations (Mail's in the right end of the To field), so users check a
  familiar place.
- Three types: determinate progress bar, indeterminate progress bar, asynchronous progress indicator.

#### Determinate Progress Bar

- Feedback on a process of known duration. The fill moves left to right between set minimum and maximum. Users expect
  it to disappear as soon as the fill completes.
- Use it when the full length can be known and you want to show how much is done (file conversion).
- Ensure it associates progress with time accurately: 90 percent in 5 seconds and 5 minutes for the last 10 percent
  makes users think something is wrong.
- Let the fill complete before dismissing the bar.
- Allow users to interrupt or stop the process, if appropriate: the progress dialog has a Cancel button (and supports
  Esc). If interrupting has side effects, the button says Stop instead of Cancel.
- If appropriate, label a determinate bar in a dialog, in sentence-style capitalization, so users know the context.

#### Indeterminate Progress Bar

- Feedback on a process of unknown duration: a spinning striped fill, provided by the system.
- Use it when the duration can't be determined. Switch to a determinate bar when the duration becomes known.
- In general, use it in a dialog or window that focuses on the process (opening a file).
- Allow users to interrupt or stop it (Cancel and Esc; Stop when interrupting has side effects).
- If appropriate, label it in a dialog in sentence-style capitalization; the label can end with an ellipsis to stress
  that processing is ongoing.
- Consider the asynchronous indicator instead when the process belongs to part of a window (a control) or space is
  limited.

#### Asynchronous Progress Indicator

- Feedback on an ongoing process; spins at a constant rate.
- Use it when space is very constrained (in a text field, near a control); suits background events such as fetching
  mail.
- If the process might change from indeterminate to determinate, start with an indeterminate bar, not the spinner: the
  bar is the same shape and size as the determinate bar.
- In general, avoid a label; the user started the process. If labelled, use a complete or partial sentence in
  sentence-style capitalization, optionally ending with an ellipsis.

#### Level Indicators

- A level indicator shows the level or amount of something and can change colour to warn of critical levels; window
  body only. Three styles: capacity, rating, relevancy.

#### Capacity Indicator

- Continuous: a translucent track filled with a coloured bar. Discrete: a row of separate rectangular segments, one per
  unit of the maximum; segments are full or empty, never partial; stretching widens segments, the count stays.
- Default fill is green; by app-defined thresholds it changes to yellow or red. If the critical value is below the
  warning value, the fill is red below critical, yellow between, green above warning (useful for a battery near
  empty).
- Use it for an amount with well-defined minimum and maximum; especially useful in dialogs and preferences users view
  briefly.
- Change the fill colour to give more information, if appropriate (warning and critical ranges).
- Use a discrete indicator for coarse values (it rounds to the nearest integer).
- In general, use tick marks with the continuous indicator only; on the discrete one they are redundant. If the
  discrete one needs very small segments, use the continuous one.
- In general, label at least the first and last tick marks.

#### Rating Indicator

- Shows a rating, by default as stars; whole stars only (rounded), not stretched, no space added between them.
- Use it in a list or table of many items, where it ranks one item against others.
- Allow users to set the rating, if appropriate (editable).
- Supply a custom image instead of the star if it makes sense in the app.

#### Relevance Indicator

- Shows relevance; most useful in a list or table, where relevance compares across items.

### Text Controls

#### Static Text Field

- Displays text users can't change; two states, active and dimmed.
- Make static text selectable when it gives an obvious benefit: users can copy an error message, a serial number or an
  IP address.

#### Text Input Field

- An editable rectangular field showing user text in the system font for the control size; can hold tokens; supports
  keyboard focus and password entry by default.
- Use it to get information from the user.
- Perform edit checks on input: if only digits are legitimate, alert when other characters are typed. Usually check
  when the user clicks outside the field or presses Return, Enter or Tab.
- Use a combo box to combine a list of choices with a text field; don't build one from a field and a menu.
- In general, display an introductory label, generally in title-style capitalization.
- Make the field's length fit the expected input; length hints at what to enter.
- Space multiple fields evenly; leave enough space that each field clearly belongs to its label; on one line leave
  plenty of space between one field's end and the next label. Usually stack fields vertically, as in a form. Multiple
  fields in a window all have the same length.

#### Token Field

- Turns text into a movable token. In general, use it inside a text field: text completion runs after a set delay;
  typing a comma or pressing Return turns the preceding text into a token.
- If appropriate, give a token a contextual menu with more information and ways to change it (Mail: the address, edit,
  add to Contacts).

#### Search Field

- A search field takes search text; usable in the window frame or body. It looks like a text field with rounded ends,
  can search while typing or wait until finished, shows a magnifying glass at the left end by default, and can show a
  cancel or clear icon.
- Use it for search within the app.
- Decide when to start the search: as users type (filtering, like find; good in a scope bar for a window's contents),
  or on Return or Enter, optionally with a completion menu of common terms.
- In general, avoid a menu of search history, for privacy. Use the menu for types, context or scope of a search.
- Avoid an introductory label; the field is recognisable. In a toolbar supply the label "Search" for icon-and-text and
  text-only toolbar modes.
- Display placeholder text if it helps users understand how search works (Safari shows the search engine).

### Content Views

#### Popover

- A popover is a transient view for functionality tied to a specific control or area. It floats above the window with
  an arrow (anchor) pointing to where it came from, and usually closes when users finish. Some can be detached into a
  panel.
- Use a popover for UI users need occasionally (Look Up); it removes clutter.
- Consider popovers instead of source lists, panels or changeable panes, for a more focused and stable UI: a rarely
  used source list's content; auxiliary panels (closes on outside click, Safari Downloads); a hide-and-show pane, so
  the window layout doesn't change.
- Allow users to detach a popover if appropriate, to keep it visible while using other windows.
- Don't use a popover as an alert. Users choose to see a popover, never an alert. For a serious problem or imminent
  data loss use an alert.
- Ensure the arrow points directly at the element that revealed it.
- In general, use the standard appearance; the HUD appearance suits only dark, immersive, media apps.
- Avoid a "close popover" button; it closes automatically when no longer needed. Edits made in it are saved however it
  closes (Done or click outside).
- Choose a closure behaviour that fits the task: transient (closes on any interaction, after a choice, like a menu);
  semitransient (closes when users interact outside it, for multi-step tasks); or app-defined.
- Avoid nesting popovers; users can't predict what a click outside both does.
- Avoid making a popover too big; it never takes over the screen; just big enough for its content while still pointing
  at its source.
- Avoid significant appearance changes when a popover is detached; the panel looks like the popover.
- If appropriate, change a popover's size while visible (minimal to expanded); animate the change smoothly so users know
  it is the same popover.

#### Table View

- A table view shows data in a primary column (leftmost in left-to-right scripts) with optional attribute columns.
  Hierarchy is revealed within the primary column with disclosure triangles, not in other columns. Attribute columns
  hold attributes of the primary data, not another level. Users can usually resize, rearrange and sometimes add and
  remove columns.
- Expanding a row lengthens the table and can widen the primary column; other columns shift right but keep their
  headings and order.
- In an editable table, users start editing by clicking once on a selected row, so double-click can mean something else
  (open the file).
- Follows the user's scroll direction setting.
- Use a table view for items with attributes; use a scrolling list for a simple list.
- Sort rows by the selected column heading. Secondary sorts may run behind the scenes, but only one column shows as
  selected. Clicking the selected heading again reverses the sort.
- Column headers are nouns or short noun phrases naming an attribute.

#### Column (Browser) View

- Shows a hierarchy one level per column. No disclosure triangles; a triangle to the right of an item shows it has
  children; clicking anywhere on the row reveals them in the next column to the right. A leaf may show details in the
  next column.
- Users scroll vertically within columns and horizontally between them. Columns have no headings.
- Use it when there is one way to sort the data, or for a deep hierarchy users move up and down often.
- Show the root level in the leftmost column; focus moves right as users select; show details of a selected leaf in
  the rightmost column.
- In general, allow users to resize columns.

#### Split View

- A split view groups two or more views and lets users adjust their relative width or height. Each subview is a pane,
  with a splitter between each pair (five panes, four splitters). It arranges views horizontally or vertically, not
  both.
- The standard "zero-width" splitter is 1 point wide; a wide splitter of 9 points exists but is rarely used.
- The whole splitter is a hot zone where the pointer becomes a move or resize pointer; for zero-width splitters the hot
  zone extends 2 points on both sides.
- Use a split view for two or more resizable content views.
- In general, use the zero-width splitter; a wide one only for a stronger distinction between panes.
- Don't let users lose the splitter: set minimum and maximum pane sizes so it stays visible, or, if users may hide a
  pane completely, provide a button that reopens it.

#### Tab View

- A tab view is a tab control (like a segmented control) with a pane per tab, the control centred horizontally on the
  top edge. Switching tabs doesn't change the size of the tab view or the window.
- Use it for a small number of content views in one place: between two and about six tabs, depending on window size.
- Use it for a few closely related peer areas; its outline signals enclosure.
- Each pane's controls affect only that pane.
- In general, inset the tab view so a margin of window body shows on all sides; controls that affect the whole window
  go outside it. Extending it to the window edges is possible but unusual.
- Label each tab with what its pane contains, so users predict it before clicking: nouns or very short noun phrases (a
  verb phrase in some contexts), title-style capitalization.
- Avoid a pop-up menu as a tab switcher. If there are too many tabs, refactor the information hierarchy.

#### Group Box

- A group box divides a window into logical areas with an outline like a tab view's, without tabs. Users don't interact
  with it, only with the controls inside. Usually untitled; a title sits above the outline.
- Seldom used in modern Mac apps; use it to show logical groupings of controls.
- Avoid nesting group boxes; use white space to group content inside one.
- Use sentence-style capitalization in its title.

### Infrequently Used Controls

These controls are not generally recommended in modern OS X apps.

#### Bevel Button

- Not recommended from OS X 10.7; consider a segmented control instead.
- A multipurpose window-body button, used singly as a push button or in groups as radio buttons or checkboxes. Square or
  rounded corners; text, icons or images; may show a downward arrow for an attached pop-up menu. Square corners when
  space is limited or buttons adjoin.
- As a push button its label is a verb or verb phrase; as radio buttons or checkboxes a noun for the setting or value.
- An icon instead of a label must be clear and unambiguous. Icon no larger than 32 x 32 px; margin of 5 to 15 px
  between icon and button edge; nearer 15 px when the button has both icon and label. Label font 10-point Lucida
  Grande Regular. Figure: 32 x 32 icon in a 58 x 57 bevel button with the label below.

#### Round Button

- Starts an immediate action; images only, no text.
- Don't use a round button as a Help button; use the standard Help button.
- Don't use round buttons as radio buttons or checkboxes.
- Treat a single letter in a round button as an icon.

#### Icon Button

- A freestanding icon that behaves as a push button in the content area; no visible edge, the whole button area is
  clickable.
- Avoid making the icon too big for the button: the invisible outer size is the hit target. Leave a margin of about
  10 px around the icon (32 x 32 icon in a 53 x 53 hit target).
- A label goes below the icon, in the small system font.
- Avoid putting an icon button too close to other elements; the whole area is clickable.
- It can carry a pop-up menu, shown by a single downward arrow; the image shows either the current selection or a fixed
  menu title.

#### Placard

- A placard shows information at the bottom edge of a document window, usually a pop-up menu left of the horizontal
  scroll bar for page or magnification.
- Don't add placard commands that change the window's contents in other ways; use an Action menu.

## What still holds

- One control size per view, and a small size only where space is tight, matches this system's 32 px and 28 px control
  heights.
- Controls used where they belong: a button acts, a checkbox shows a state, static text labels, a segmented control
  switches views; never one control faking another.
- Label rules: verb titles for buttons, nouns for options, segments, tabs and column headers, an ellipsis when a button
  opens another window, a label that names both states of a checkbox. Apple's title-style capitalization is replaced by
  this system's sentence case.
- Counts that still guide choice: radio buttons for two to about five, a pop-up for up to 12, a list beyond that,
  command menus of 3 to 12 items, two to about six tabs.
- Destructive buttons kept apart from safe ones; Cancel with Esc on long processes, Stop where interrupting has side
  effects.
- Progress honesty: consistent location, progress tied to time, let the fill finish, switch to determinate when known.
- Popover behaviour: anchored to its source, closes by itself, never an alert, not nested, saves edits on close.
- Table rules: sort by one visible column, a second click reverses, noun headers, single click on a selected row to
  edit.
- Split views never lose their splitter; a hidden pane has a button to bring it back.
- Not taken: Aqua bezels, gradient, textured and bevel styles, round and circular buttons, rounded search fields,
  disclosure triangles, traffic-light level colours, Lucida Grande and the AppKit API detail.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| 2014-controls-and-views-01 | Use the standard look of each control rather than a custom one | adopt | Use the system's `c-*` component classes | interaction |
| 2014-controls-and-views-02 | Avoid mixing control sizes in one view; regular by default, small (or mini) only where space is at a premium | adapt | Default 32 px (`--size-control`), small 28 px (`--size-control-sm`) in dense panels; one size per row or panel; no mini below 28 px | layout, interaction |
| 2014-controls-and-views-03 | Don't resize controls vertically; height is fixed per size | adopt | Control heights come from size tokens only | interaction |
| 2014-controls-and-views-04 | Use the system font at the size made for the control | adapt | Controls use the label text style from the typography page | typography |
| 2014-controls-and-views-05 | Space controls evenly using the layout guides; keep layout through resizing and localisation | adapt | Gaps come from the spacing scale; only layout items set space | spacing, layout |
| 2014-controls-and-views-06 | Window-frame (toolbar) controls have their own style and are not used in the body, and body styles are not used in the frame | adapt | The top bar has its own compact button and search styles; body controls keep body styles | top-bar |
| 2014-controls-and-views-07 | Push button performs an instantaneous app action and may open another window | adopt | | button |
| 2014-controls-and-views-08 | Push button always contains text, never an image | adapt | Text buttons are the default; an icon-only button is allowed for well-known icons with a tooltip and accessible name (current HIG note) | button |
| 2014-controls-and-views-09 | Don't use a push button to show a state; use a checkbox | adopt | | button, checkbox-radio |
| 2014-controls-and-views-10 | Don't use a push button as a label; use static text | adopt | | button |
| 2014-controls-and-views-11 | Avoid attaching a menu to a push button | adapt | A menu button is its own variant with a menu indicator, not a plain push button | button, menu |
| 2014-controls-and-views-12 | Leave enough space between buttons; keep destructive buttons away from safe ones | adopt | Danger button separated from the primary group | button, spacing |
| 2014-controls-and-views-13 | Button title is a verb or verb phrase, as specific as possible ("Choose Picture..."), no "now" | adopt | | button, writing |
| 2014-controls-and-views-14 | Title-style capitalization for push button titles | leave | superseded by the current HIG: reference/components/button.md; sentence case per button-11 and the writing page | writing |
| 2014-controls-and-views-15 | Ellipsis in the title when the button opens another window, dialog or app | adopt | | button, writing |
| 2014-controls-and-views-16 | Button width fits its title; height fixed per size | adopt | | button |
| 2014-controls-and-views-17 | Don't introduce a push button with a static label; say the action in the title | adopt | | button, writing |
| 2014-controls-and-views-18 | Radio buttons for mutually exclusive related choices; content and label don't change with context | adopt | | checkbox-radio |
| 2014-controls-and-views-19 | Checkboxes when more than one can be chosen; a checkbox, never a single radio, for one on-off choice | adopt | | checkbox-radio |
| 2014-controls-and-views-20 | Radio group of two to about five items; use a pop-up menu beyond five | adopt | Matches select-04 (select from about six options) | checkbox-radio, select |
| 2014-controls-and-views-21 | Don't use a radio button to start an action | adopt | | checkbox-radio |
| 2014-controls-and-views-22 | Each radio has a label for its choice, sentence case; a group label introduces the set | adopt | | checkbox-radio, writing |
| 2014-controls-and-views-23 | Horizontal radio groups use consistent spacing sized to the longest label; group label baseline aligns with the first option | adapt | Prefer a vertical group; horizontal groups use one gap token; label and first option share a baseline | checkbox-radio, spacing |
| 2014-controls-and-views-24 | Checkbox for two opposite states | adopt | | checkbox-radio |
| 2014-controls-and-views-25 | Left-align independent checkboxes; indent dependent ones under their parent and disable them until it is on | adopt | | checkbox-radio, form |
| 2014-controls-and-views-26 | Checkbox label clearly implies both states; else use two radio buttons | adopt | | checkbox-radio, writing |
| 2014-controls-and-views-27 | Sentence case for checkbox labels; a label introduces the group | adopt | | checkbox-radio, writing |
| 2014-controls-and-views-28 | A dash in a checkbox shows a mixed state | adopt | Indeterminate checkbox shows a dash | checkbox-radio |
| 2014-controls-and-views-29 | Arrange checkboxes in a column | adopt | | checkbox-radio |
| 2014-controls-and-views-30 | Gradient button: image-only button for actions on an adjacent list or view (add, remove, action) | adapt | Small icon buttons in a list or table footer, each with a tooltip and accessible name; no gradient look | button, data-table |
| 2014-controls-and-views-31 | Use familiar system images (Add, Action) on such buttons | adopt | Use the system icon set's plus and more icons | icons |
| 2014-controls-and-views-32 | Disclosure triangle to reveal more detail or subordinate items | leave | Dawid's rule: no chevrons for expand and collapse; the item opens by clicking its header | interaction |
| 2014-controls-and-views-33 | A disclosure control in a dialog has a label that says what it shows or hides and changes with state ("Show advanced settings" / "Hide advanced settings") | adapt | The clickable header text names the section; its open state is announced with `aria-expanded` | writing, accessibility |
| 2014-controls-and-views-34 | Disclosure button expands a dialog with more choices for one control, placed beside that control | leave | Dawid's rule: no chevrons for expand and collapse | form |
| 2014-controls-and-views-35 | Scope buttons only in a scope or filter bar, to narrow a search; text or images | adapt | Filter row above a table uses the segmented or tabs style for scope; not a separate button style | data-table, tool-page |
| 2014-controls-and-views-36 | Round rectangle scope buttons to save and edit search criteria | leave | Dawid's rule: no pills or fully rounded shapes | tool-page |
| 2014-controls-and-views-37 | One standard Help control; never a custom imitation | adapt | One help icon button from the icon set, same everywhere | icons, button |
| 2014-controls-and-views-38 | Help button is a clear circular button | leave | Dawid's rule: no pills or fully rounded shapes | button |
| 2014-controls-and-views-39 | Help button bottom-left in a dialog with OK and Cancel, aligned with them; bottom-right in a dialog without dismiss buttons | adapt | Help sits at the start of the dialog footer, buttons at the end | popover-dialog |
| 2014-controls-and-views-40 | Pop-up menu presents mutually exclusive choices; nouns or adjectives, not verbs; checkmark beside the current value | adopt | Select's open list marks the chosen option with a check | select |
| 2014-controls-and-views-41 | Exploratory press doesn't change the value; leaving without release keeps the current value | adopt | Escape or click outside closes the list without changing the value | select |
| 2014-controls-and-views-42 | Pop-up menu for up to 12 choices; scrolling list for more than 12 | adapt | Select up to 12 options; above that a searchable select or list (select-05, select-06) | select |
| 2014-controls-and-views-43 | Replace six or more radio buttons with a pop-up menu to save space | adopt | | select, checkbox-radio |
| 2014-controls-and-views-44 | Menu of commands is a pull-down (menu), not a pop-up | adopt | | select, menu |
| 2014-controls-and-views-45 | Title-style capitalization for pop-up items | leave | superseded by the current HIG: reference/components/select.md; sentence case | writing |
| 2014-controls-and-views-46 | Introductory label left of the pop-up, sentence case | adapt | Label above the field by default, left in a toolbar (select-13) | select, form |
| 2014-controls-and-views-47 | No submenus in a pop-up menu | adopt | | select |
| 2014-controls-and-views-48 | No variable number of items in a pop-up menu | adopt | | select |
| 2014-controls-and-views-49 | No pop-up menu for multiple simultaneous selection; use checkboxes or a menu with checks | adopt | | select, checkbox-radio |
| 2014-controls-and-views-50 | A command that changes the menu's own contents goes at the bottom below a separator | adopt | "Add ..." option last, after a divider | select |
| 2014-controls-and-views-51 | Stacked pop-up menus share one width | adopt | Fields in a form column share the column width | form |
| 2014-controls-and-views-52 | Action menu: an always-visible shortcut to a handful of commands for a context, using the standard Action icon and no label | adapt | A "more" icon button opens a menu; it carries a tooltip and accessible name ("More actions") | menu, button |
| 2014-controls-and-views-53 | Don't draw a custom Action image | adopt | Use the set's more icon | icons |
| 2014-controls-and-views-54 | Action menu items are also available elsewhere and show no keyboard shortcuts | adapt | Every item exists in another route (toolbar, row action or keyboard); shortcuts may show in the menu, as on the menu page | menu |
| 2014-controls-and-views-55 | Action menu sits at the bottom of a list or in a toolbar, tied to its context, never loose in the body | adopt | Row or table header "more" menus act on that table only | menu, data-table |
| 2014-controls-and-views-56 | Share button and menu with the standard Share image, no label, in the toolbar | leave | outside the desktop-only scope; OS share sheets and extensions are not drawn by the system | top-bar |
| 2014-controls-and-views-57 | Scrolling list for an arbitrarily large set; not for a small limited range | adopt | | data-table, select |
| 2014-controls-and-views-58 | Truncate long list items with an ellipsis in the middle, keeping start and end | adapt | Middle truncation for file names and paths; end truncation for prose, with the full value in a tooltip | data-table, tooltip |
| 2014-controls-and-views-59 | Striped background to help scan a long list | adapt | Row dividers by default; zebra stripes only on a long dense table, in a sunken tint | data-table |
| 2014-controls-and-views-60 | Give a list an introductory label | adopt | | data-table |
| 2014-controls-and-views-61 | Command pop-down: fixed title, 3 to 12 commands, no introductory label, opens on a click anywhere | adopt | Menu button label is the menu title | menu |
| 2014-controls-and-views-62 | Combo box for a list plus a custom entry; typing highlights the matching item; typed items not added to the list | adopt | Matches select-07 | select |
| 2014-controls-and-views-63 | Combo box: single choice, a meaningful default, the most likely choices listed, a label | adopt | | select |
| 2014-controls-and-views-64 | Combo list no wider than the field; truncate long items | adopt | | select |
| 2014-controls-and-views-65 | Segmented control: two or more segments for a few related choices or to switch views; exclusive or inclusive | adopt | | tabs |
| 2014-controls-and-views-66 | Segments hold text or images, never a mix | adopt | | tabs, icons |
| 2014-controls-and-views-67 | Don't use a segmented control for add and delete | adopt | Add and remove are separate buttons | tabs, button |
| 2014-controls-and-views-68 | All segments the same width | adopt | | tabs |
| 2014-controls-and-views-69 | Segment text is a noun or short noun phrase; a text segmented control needs no introductory label | adopt | Sentence case per the writing page | tabs, writing |
| 2014-controls-and-views-70 | Custom segment images 17 x 15 (regular), 14 x 13 (small), 12 x 11 (mini) px | adapt | Icons are 16 px in a 32 px control and 14 px in a 28 px control (icons page) | icons |
| 2014-controls-and-views-71 | Image segments may have a text label below the control | adapt | Icon-only segments carry tooltips and accessible names | tabs, tooltip |
| 2014-controls-and-views-72 | Slider for fine adjustment across a range, with live feedback while dragging | adopt | | form |
| 2014-controls-and-views-73 | A slider moves in the direction that makes sense (up for louder), whatever the scroll setting | adopt | | interaction |
| 2014-controls-and-views-74 | Directional thumb with tick marks, round thumb without | leave | Dawid's rule: no pills or fully rounded shapes; the thumb is a square handle with cut corners | shape |
| 2014-controls-and-views-75 | Label at least the start and end values; label interior ticks when they can't be deduced | adopt | | form |
| 2014-controls-and-views-76 | Give a slider an introductory label; show tick marks only when specific values matter | adopt | | form, writing |
| 2014-controls-and-views-77 | Circular slider | leave | Dawid's rule: no pills or fully rounded shapes | form |
| 2014-controls-and-views-78 | Path control: show a location plainly and let users retrace their steps; middle levels hidden when too long; use only when needed | adapt | Breadcrumb in the page header; collapse middle levels into a menu when too long | page-header |
| 2014-controls-and-views-79 | Colour well shows the current colour and opens the colour picker | adapt | A swatch button opens a colour popover | form |
| 2014-controls-and-views-80 | An image well that can be cleared supports Edit commands and the Clipboard | adopt | Upload target supports paste and delete | form, images |
| 2014-controls-and-views-81 | Date picker: text field (with stepper) when space is tight and dates are specific; calendar for browsing | adapt | Text field with format hint plus a calendar popover; no stepper | form, text-field |
| 2014-controls-and-views-82 | Stepper beside a value field to increment and decrement | adapt | Number field takes Up and Down arrow keys; optional minus and plus buttons | text-field |
| 2014-controls-and-views-83 | Put progress indicators in a consistent location | adopt | | progress |
| 2014-controls-and-views-84 | Determinate bar fills left to right for a known duration, disappears when complete | adopt | | progress |
| 2014-controls-and-views-85 | Progress tracks time accurately (not 90 percent in 5 s then 5 min) | adopt | | progress |
| 2014-controls-and-views-86 | Let the fill complete before dismissing the bar | adopt | | progress, motion |
| 2014-controls-and-views-87 | Interruptible processes have Cancel and Esc; Stop when interrupting has side effects | adopt | | progress, button |
| 2014-controls-and-views-88 | Label a progress bar in a dialog, sentence case; an indeterminate label may end with an ellipsis | adopt | | progress, writing |
| 2014-controls-and-views-89 | Indeterminate bar for unknown duration; switch to determinate once known | adopt | | progress |
| 2014-controls-and-views-90 | Spinning striped fill for indeterminate progress | leave | superseded by the current HIG: reference/components/progress.md; indeterminate bar moves a plain segment, still under reduced motion | progress |
| 2014-controls-and-views-91 | Small spinner where space is constrained or a background task belongs to one control; no label usually | adopt | Inline spinner in a field or button | progress |
| 2014-controls-and-views-92 | If a process may become determinate, start with an indeterminate bar, not a spinner, because it shares the bar's shape | adopt | | progress |
| 2014-controls-and-views-93 | Capacity indicator for an amount with a fixed minimum and maximum; continuous or discrete segments | adopt | Meter variant of progress | progress |
| 2014-controls-and-views-94 | Fill changes green to yellow to red at warning and critical levels | adapt | Dawid's rule: status always icon plus word plus colour; the meter adds a status label ("Low", with icon) when it crosses a threshold | status-label, progress |
| 2014-controls-and-views-95 | Tick marks only on the continuous indicator; label at least the first and last | adopt | | progress |
| 2014-controls-and-views-96 | Rating indicator in lists of many items, whole stars only, optionally editable | adapt | Show a rating as a number ("4 of 5") with an optional bar; star glyphs only if the icon set has one | data-table |
| 2014-controls-and-views-97 | Relevance indicator in a list or table, compared across rows | adopt | A thin bar in a table cell, with the value as text | data-table |
| 2014-controls-and-views-98 | Static text is selectable when copying it helps (error message, serial number, IP address) | adopt | | writing, interaction |
| 2014-controls-and-views-99 | Text field for user input; supports focus and password entry | adopt | | text-field |
| 2014-controls-and-views-100 | Check input when the user leaves the field or presses Return, Enter or Tab | adapt | Validate on blur and submit; errors shown inline beside the field, not as an alert | form, inline-message |
| 2014-controls-and-views-101 | Use a combo box for a list plus text, never a field and a menu side by side | adopt | | select, text-field |
| 2014-controls-and-views-102 | Introductory label for a text field, title-style capitalization | adapt | A visible label above the field, sentence case (writing page) | text-field, writing |
| 2014-controls-and-views-103 | Field length fits the expected input | adopt | | text-field, form |
| 2014-controls-and-views-104 | Space fields evenly; stack them vertically; fields in one window share a length | adapt | A form is one column; fields share the column width except short known inputs (postcode, year) | form |
| 2014-controls-and-views-105 | Token field turns text into tokens on comma or Return, with completion after a delay | adopt | | text-field |
| 2014-controls-and-views-106 | A token may have a contextual menu with details and edits | adopt | | text-field, menu |
| 2014-controls-and-views-107 | Search field with rounded ends | leave | Dawid's rule: no pills or fully rounded shapes; the search field is a text field with a search icon | text-field |
| 2014-controls-and-views-108 | Magnifying glass at the start and a clear control at the end of the search field | adopt | | text-field, icons |
| 2014-controls-and-views-109 | Decide when search runs: live filtering as users type, or on Return | adopt | Filtering a visible list is live; a full search runs on Return | text-field, tool-page |
| 2014-controls-and-views-110 | Avoid showing search history, for privacy; use the menu for scope | adopt | | text-field |
| 2014-controls-and-views-111 | No introductory label on a search field; placeholder text may explain what it searches | adapt | No visible label; placeholder names the scope ("Search sessions"); the field has an accessible name | text-field, accessibility |
| 2014-controls-and-views-112 | Popover for occasional, focused functionality tied to a control or area | adopt | | popover-dialog |
| 2014-controls-and-views-113 | Prefer a popover to a rarely used panel or a hide-and-show pane, so the window layout stays stable | adopt | | popover-dialog, app-shell |
| 2014-controls-and-views-114 | Let users detach a popover into a panel if useful, looking much the same | adapt | Only where a tool page needs it; the panel keeps the popover's surface and content | panel |
| 2014-controls-and-views-115 | Never use a popover as an alert; use an alert for serious problems or data loss | adopt | | popover-dialog |
| 2014-controls-and-views-116 | The popover arrow points at the element that opened it | adapt | No arrow; the popover is placed against its trigger edge and stays inside the window | popover-dialog |
| 2014-controls-and-views-117 | Standard popover appearance; HUD appearance only for dark immersive media apps | leave | dark theme only; the HUD style is not drawn | popover-dialog |
| 2014-controls-and-views-118 | No close button in a popover; it closes when no longer needed and keeps the edits | adopt | Escape and click outside close it; focus returns to the trigger | popover-dialog |
| 2014-controls-and-views-119 | Transient closure for a choice list, semitransient for a multi-step task | adopt | | popover-dialog |
| 2014-controls-and-views-120 | Don't nest popovers | adopt | No popout opens another | popover-dialog |
| 2014-controls-and-views-121 | A popover is just big enough for its content | adopt | | popover-dialog |
| 2014-controls-and-views-122 | A popover may change size in place, with a smooth animation | adopt | Uses the motion page's expand duration | popover-dialog, motion |
| 2014-controls-and-views-123 | Table: data in the primary (first) column, attributes in further columns; hierarchy only in the primary column | adopt | | data-table |
| 2014-controls-and-views-124 | Users can resize and rearrange columns, sometimes add and remove them | adopt | | data-table |
| 2014-controls-and-views-125 | Expanding a row may shift columns, never reorder or rename them | adopt | | data-table |
| 2014-controls-and-views-126 | In an editable table a single click on a selected row starts editing; double click opens | adopt | | data-table, interaction |
| 2014-controls-and-views-127 | Use a list, not a table, when items have no attributes | adopt | | data-table |
| 2014-controls-and-views-128 | Sort by one visible column; a second click on its heading reverses the sort | adopt | | data-table |
| 2014-controls-and-views-129 | Column headers are nouns or short noun phrases | adopt | Sentence case | data-table, writing |
| 2014-controls-and-views-130 | Column (browser) view for a deep hierarchy with one sort order; root on the left, details of a leaf on the right; no headings | adapt | Miller columns only on tool pages that browse a tree; the "has children" mark is a plain arrow, not a disclosure control | tool-page |
| 2014-controls-and-views-131 | Let users resize columns of a column view | adopt | | tool-page |
| 2014-controls-and-views-132 | Split view for two or more resizable panes, in one direction | adopt | Split layout item | layout, app-shell |
| 2014-controls-and-views-133 | Splitter is 1 point, with a hot zone 2 points either side; wide 9-point splitter rarely | adapt | 1 px divider with a 5 px hit area (2 px each side) and the resize pointer | divider, layout |
| 2014-controls-and-views-134 | Don't let users lose the splitter: set pane minimum and maximum, or give a button to reopen a hidden pane | adopt | | layout, app-shell |
| 2014-controls-and-views-135 | Tab view for two to about six closely related peer panes; switching doesn't resize the window | adopt | | tabs |
| 2014-controls-and-views-136 | Tab control centred on the top edge of an outlined, inset pane | leave | superseded by the current HIG: reference/components/tabs.md; tabs sit at the start of a row above the content, no enclosing outline | tabs |
| 2014-controls-and-views-137 | Each pane's controls affect only that pane; window-wide controls sit outside the tab view | adopt | | tabs |
| 2014-controls-and-views-138 | Tab labels are nouns or very short noun phrases that predict the pane | adopt | Sentence case | tabs, writing |
| 2014-controls-and-views-139 | Tab labels in title-style capitalization | leave | superseded by the current HIG: reference/components/tabs.md; sentence case | writing |
| 2014-controls-and-views-140 | No pop-up menu as a tab switcher; too many tabs means refactoring the hierarchy | adopt | | tabs |
| 2014-controls-and-views-141 | Group box to show logical groups; seldom used; never nested; use white space inside | adapt | Group with spacing and a section heading first; a surface or card only when the group needs a frame | surface, spacing, card |
| 2014-controls-and-views-142 | Group box title in sentence case | adopt | | writing |
| 2014-controls-and-views-143 | Bevel buttons, used singly or grouped | leave | superseded by the current HIG: reference/components/button.md; bevel styles are period visual style | button |
| 2014-controls-and-views-144 | Button with an icon: icon no larger than 32 x 32, 5 to 15 px margin; 10-point Lucida Grande label | leave | superseded by the current HIG: reference/apple-foundations/typography.md; icon sizes come from the icons page | icons |
| 2014-controls-and-views-145 | Round buttons, images only | leave | Dawid's rule: no pills or fully rounded shapes | button |
| 2014-controls-and-views-146 | Don't use round buttons as Help, radio buttons or checkboxes | adopt | Each job has its own control | button, checkbox-radio |
| 2014-controls-and-views-147 | Icon button: whole invisible area is the target; about 10 px margin around the icon; keep it clear of other elements | adapt | Icon button is 32 px (28 px small) with a 16 px icon; minimum target 28 px; hover shows its shape | button, interaction |
| 2014-controls-and-views-148 | Icon button label goes below the icon in the small font | adapt | Labels sit beside the icon with an 8 px gap; no stacked labels (button-15) | button, icons |
| 2014-controls-and-views-149 | Placard: view controls (page, zoom) at the bottom edge of a document window; no other commands there | adapt | View controls (zoom, page) sit in a status row at the bottom of a canvas; other commands go in a menu | tool-page |
