---
session_id:
  - 0324ba22-5562-49e1-9882-8a51a75e26ba
title: "Macintosh Human Interface Guidelines (1992): Menus"
document: Macintosh Human Interface Guidelines (1992)
source: https://aresluna.org/ui-style-guides/Apple%20historic/Macintosh%20Human%20Interface%20Guidelines%20%281992%29.pdf
pdf_pages: "73-121"
printed_pages: "49-97"
chapters: [Menus]
read: in full
guide_pages: [menu, principles, app-shell, layout, writing, interaction, popover-dialog, motion, progress, messages, typography, divider, accessibility, checkbox-radio, icons, select, text-field, shape, tool-page, panel, elevation]
---

# Macintosh Human Interface Guidelines (1992): Menus

## Chapter structure

Chapter 4 opens (printed 49-51) with the kinds of menu (pull-down, scrolling, hierarchical, pop-up, palettes,
tear-off) and the select-then-choose order of actions (Figure 4-1). Its sections, in order: The Menu Bar; Menu
Behavior; Menu Elements (Menu Item Names, Grouping Items in Menus, Menu Dividers); Standard Characters and Text Style
in Menus (Checkmarks and Dashes, The Ellipsis Character, A Diamond Mark in the Application Menu, Avoid Nonstandard
Marks, Text Styles in Menus); Toggled Menu Items; Scrolling Menus; Hierarchical Menus; Pop-Up Menus (Standard Pop-Up
Menus, Type-In Pop-Up Menus); Tear-Off Menus and Palettes (Tear-Off Menus, Palettes). This note stops at printed page
97; Standard Macintosh Menus and Keyboard Equivalents are in `1992-standard-menus.md`.

Figures are screen captures of 1-bit and gray menus, often in pairs: a wrong menu beside the right one, with captions
such as "Don't use arbitrary symbols in menus" and "Avoid more than one level of submenus". Rules are stated in prose
with imperative sentences; there are no tables or checklists in this part.

## Rules

### Menus

#### (Chapter opening)

- Menus present lists of menu items: commands, attributes or states. The user can browse menus or choose an item.
- Pull-down menus are in the menu bar; hierarchical menus have submenus that descend from pull-down items; some menus
  can be torn off to become palettes; pop-up menus generally appear in dialog boxes. Implementation is in Inside
  Macintosh: Macintosh Toolbox Essentials.
- The order of actions: first select an object, then choose a command to act on it. This holds in the Finder and in
  applications (Figure 4-1).
- Menus follow see-and-point: people don't have to remember command names because they can see all options and choose
  any available one.
- The menu bar reflects perceived stability and aesthetic integrity: a stable place to look for commands, always at the
  top of the screen. Only the menu bar is visible until the user pulls a menu down, so the content stays the main
  attraction.
- Each application, desk accessory and the Finder has its own menu bar with standard and application-specific menus.

#### The Menu Bar

- The menu bar runs across the top of the screen and holds words and icons that title each menu. It should be visible
  and always available. Nothing should ever appear on top of the menu bar or obscure it.
- The menu bar always contains the standard menus: Apple, File, Edit, Help and Application. The Keyboard menu is an
  optional standard menu that appears when a non-Roman script system is installed. Standard menu titles never change.
  Apple, Help, Keyboard and Application titles are icons, not words.
- Put as many menus between the standard menus as are essential and as fit on the smallest screen the application runs
  on. Leave some room for localization and for menus added by third-party utilities (Figure 4-2). Menu bar width
  depends on the screen. Figure 4-2 labels the Apple menu, File and Edit as standard menus at the left, View, Label and
  Special as application-specific menus (Finder is the current application), and Help and Application as standard menus
  at the right. Figure 4-3 shows the same Finder titles (File, Edit, View, Label, Special) on a 19-inch, a 13-inch and a
  9-inch screen; it prints no widths in pixels.
- Menu titles remain constant: this adds to perceived stability and helps users identify applications when they
  switch.
- A menu title is a word that reflects the category of its commands (Edit holds commands that edit the document's
  contents).
- Choose titles with word lengths in other languages in mind so they fit when localized (Figure 4-4, the Finder menu
  bar in six languages).
- Menu titles always remain visible. If every item in a menu is unavailable, dim the title (draw it in gray). The user
  can still open a dimmed menu and read its items (Figure 4-5).
- The menu bar should be visible at all times as a visual anchor. An application with screen-sized presentations may
  hide it, but must provide a way, such as a keyboard equivalent, to bring it back, and that way must be clearly
  visible on screen while the menu bar is hidden (for example a button labeled "Menu Bar").

#### Menu Behavior

- The user selects an object, then chooses a menu item: identify what to act on, then specify the action.
- To use a menu the user points at a title and presses the mouse button; while it is down the title is highlighted and
  the menu is shown. Nothing happens until the user chooses an item.
- People can look at menus without completing an action, to scan for features or to find a command by context (for
  example "the third item with an ellipsis").
- With the button down the user can move anywhere (except back into the menu bar) without the menu closing. The menu
  closes when the pointer returns to the menu bar, or when the user moves off the menu and releases.
- To choose, the user drags down the items; each highlights under the pointer. On release over a highlighted item the
  item blinks briefly, the menu disappears and the operation runs.
- Keep the menu title highlighted until the operation is complete; then return it to normal.
- Give feedback during the operation: the animated watch cursor for a short one; a status dialog box if it takes a bit
  longer; run a long operation asynchronously in the background (Figure 4-7).
- People have built-in expectations of how long they will wait; tell them the computer is still working.
- A user who switched to another application won't see the cursor; a more visible form such as a status dialog box may
  be better.
- Example timings: the Finder shows a "Searching" dialog when Find lasts longer than about four seconds, because people
  wait for its result; it waits about eight seconds (about twice as long) before showing "Emptying Trash", because
  people are not waiting to use that result.
- When an item opens a window with editable text, such as a modal dialog, make the menu bar active and enable the Edit
  menu and other appropriate menus. Don't keep the title highlighted: as long as the user can use at least one menu, no
  title stays highlighted.

#### Menu Elements

- Menu elements: words or icons naming items, keyboard equivalents, dividers and marks (Figure 4-8). Items usually
  apply to the current selection; some apply to the whole document or window.

#### Menu Item Names

- Two categories of item: commands and attributes.
- Name a command with a verb or verb phrase that declares the action (Save: save my file; Copy: copy the selected
  data).
- Name an item that changes an attribute of the selection with an adjective or adjective phrase. It should fit the
  sentence "Change the selected object or objects to . . ." (Bold: "Change the selected text to bold") (Figure 4-9).
- Use one word for item names when possible.
- Capitalize the first letter of the first word of each command and the important words in phrases (title case; the
  Language chapter, "Style", printed page 306, has the rules) (Figure 4-10).
- Items are drawn in the system font, 12-point Chicago in the Roman system; the system font varies with the localized
  system.
- An unavailable item is shown in gray letters and is not highlighted when the pointer moves over it (Figure 4-11).

#### Grouping Items in Menus

- Items in a menu are logically related to each other and to the title. Grouping breaks the menu up so items are found
  quickly. Logical grouping is the most important aspect of arranging menus.
- In general put the most frequently used items at the top and the least used at the bottom, but make groups that make
  sense to the user rather than putting all the most-used items at the top.
- In a menu with both kinds, group actions together and attributes together. In a menu of one kind, group related
  actions or attributes (the Edit menu's simple text-editing commands form a set).
- Group interdependent attributes as a mutually exclusive group or an accumulating group. The Style menu separates the
  accumulating style group from Plain Text, which turns off all other attributes (Figure 4-12).
- How many dividers to use is partly an aesthetic decision; Figure 4-13 shows the right balance against too little and
  too much grouping.

#### Menu Dividers

- Use the standard divider to separate groups: a gray line on color and gray-scale screens, a dotted line on
  black-and-white screens (Figure 4-14).
- Use the standard dividers even though the Menu Manager allows others. Don't use a dimmed menu item as a divider; a
  dimmed item always means an item that is usually available but not in this context (Figure 4-15).

#### Standard Characters and Text Style in Menus

- Use only standard characters to add information: checkmarks, dashes and ellipsis characters. Don't use arbitrary
  symbols; they confuse people. A Style menu may show item names in their text styles (Figure 4-16).

#### Checkmarks and Dashes in Menus

- A checkmark marks a setting that applies to the entire selection; a dash marks a setting that applies to only part
  of it.
- In a mutually exclusive group only one item is in effect at a time (in dialogs these are radio buttons). Mark it with
  a checkmark; when the user chooses another, move the checkmark (Left, Center, Right in a graphics menu)
  (Figure 4-17).
- In an accumulating (nonexclusive) group any number can be in effect (in dialogs these are checkboxes). A checkmark
  marks each one in effect (Figure 4-18, all text bold).
- Use dashes when an attribute applies to part of the selection: text in two styles shows a dash beside each style name
  (Figure 4-19).
- Marks may be combined: whole selection bold (check), part italic and part underlined (dashes) (Figure 4-20). Many
  styles in text is not recommended for readability.

#### The Ellipsis Character in Menus

- An ellipsis (…) after an item means the command needs more information from the user before it executes. Type the
  ellipsis character (Option-;), not three periods; the spacing differs.
- Use it only to say a command needs more information, as opposed to one that executes immediately. Find… in the
  Finder's File menu is correct (Figure 4-21).
- Don't use an ellipsis on a command that never shows a dialog asking for more information but executes immediately;
  the user expects a dialog that never comes (Figure 4-22).
- An ellipsis doesn't simply mean a window will appear. Get Info has none and shouldn't: the window it opens completes
  the command and asks for no input (Figure 4-23).
- Don't use an ellipsis on a command that shows an alert to warn of a dangerous action, especially if the alert appears
  only sometimes; that is a chance to cancel, not a request for information (Figure 4-24).

#### A Diamond Mark in the Application Menu

- When a background application needs the user's attention, use the Notification Manager. At minimum, show a diamond
  mark next to the application's name in the Application menu and alternate the application's small icon with the
  Application menu icon in the menu bar (Figure 4-25).
- Other techniques: play a sound and show an alert box (Inside Macintosh: Processes).

#### Avoid Nonstandard Marks in Menus

- Don't use nonstandard marks or arbitrary graphic symbols in menus: they add clutter and people won't know what a
  circle, plus sign or tilde means (Figure 4-26).

#### Text Styles in Menus

- Text styles may show the effect of a text attribute, only in a Style menu (Figure 4-27). Outline style is also used
  in the Size menu for installed bitmapped sizes and all TrueType sizes.
- Use the standard wording for style items. They are toggled items: first choice sets the attribute on the selection,
  a second choice on the same selection reverses it (Figure 4-28).
- Don't use text styles to show other, non-style information about items; it distracts and confuses.
- Don't combine arbitrary marks and text styles to pack menus with information. Use plain 12-point Chicago for commands
  and standard marks only where they belong. Give keyboard equivalents only to the most often used items
  (Figure 4-29).

#### Toggled Menu Items

- A toggled item changes between two states each time it is chosen, like a light switch.
- Three types: one item whose name changes with the state (Show Ruler / Hide Ruler); one item with a checkmark when in
  effect (Bold); a pair of items for opposite states with a checkmark on the one in effect.
- If there is room, use two items describing opposite states: both are visible and there is less confusion. Set them off
  with dividers as a related set and check the active one (Figure 4-30).
- With no room, use one item that names a specific action and change its name to the opposite action when chosen. The
  name must be unambiguous: verbs expressing opposite actions (Grid On becomes Turn Grid On / Turn Grid Off)
  (Figure 4-31).
- Avoid phrases with two readings: does Use Grid mean the grid is on, or that the command turns it on? (Figure 4-32).
- Don't use one item with a toggled checkmark to show presence or absence of a feature such as a grid or a ruler: a
  check on Grid On might mean on, but no check doesn't clearly mean off. Any change to content or working environment
  should be visible on screen, not shown only by a checkmark on one ambiguous item (Figure 4-33).

#### Scrolling Menus

- A scrolling menu has more items than fit on the screen. A nonscrolling menu can usually hold between eight and twelve
  items and still be easy to use.
- Scrolling menus should exist only when a user adds many items to a customizable menu like the Font menu.
- When a menu is too long, an indicator at the bottom shows there are more items; once scrolling starts, an indicator at
  the top shows items hidden above. Dragging past the last visible item scrolls; when the last item shows, the
  downward indicator disappears (Figures 4-34, 4-35). Dragging back to the top scrolls back the same way.
- If the user leaves and reopens the menu, it appears in its original position with the indicator at the bottom.

#### Hierarchical Menus

- A hierarchical menu has an item from which a submenu descends; it adds choices without using menu-bar space. Resting
  on the item opens the submenu after a brief delay. Mark the item with a triangle facing right (Figure 4-36).
- Submenus add complexity, hide choices behind a layer and are physically harder to use. Use one only when there are
  more menus than fit in the menu bar (Figure 4-37, unnecessary submenus).
- Put a submenu in a menu logically related to its choices. If there is still room in the menu bar, the submenus
  would be more visible as pull-down menus (Figures 4-38, 4-38's 9-inch screen with room for Size and Style).
- Fonts should always be in their own separate menu, because users often have very long font lists.
- If there is still a lot of space between the last menu title and the Help, Keyboard and Application menus, keep using
  pull-down menus rather than hierarchical ones.
- Submenus work best for attributes. The submenu's title item should clearly represent its choices; a set of
  attributes is easier to name than a set of verbs (Figure 4-39).
- A main menu may hold both ordinary items and submenu titles. Keyboard equivalents may go on items in a main menu or a
  submenu.
- Never use more than one level of submenus: a second level is buried too deep, takes longer to browse and is
  physically hard to use without slipping off the first submenu (Figure 4-40).

#### Pop-Up Menus

- A pop-up menu presents mutually exclusive choices in a dialog box or window, to select one from many. It usually has
  a title to its left (in left-to-right scripts), looks like a rectangle with a drop shadow, and shows the current
  choice and a triangle indicator (Figure 4-41).
- It acts like other menus: drag through, choose; the item flashes and becomes the current choice. Moving outside the
  menu leaves the current value. At the top or bottom of the screen it scrolls.
- It hides its choices; use one when the user doesn't need to see all choices all the time.
- Use a pop-up menu for 5 to 12 items, so all choices show when it is open without scrolling. For more than 12 items
  use a scrolling list instead: scrolling a pop-up and reversing direction is hard (Figure 4-42).
- For only a few choices consider another element: three exclusive column types are better as radio buttons, which
  take little more space and are always visible (Figure 4-43).
- A pop-up menu allows a single selection; its choices are nouns (things) or adjectives (states or attributes). Don't
  use one when more than one selection is needed: the user sees only the current choice, not all settings in effect.
- Don't use pop-up menus for accumulating attributes like text style. Present those as checkboxes in a dialog or as a
  pull-down menu ("many-from-many" choices are checkboxes) (Figure 4-44).
- Never create a hierarchical pop-up menu.
- Pop-up menus are not a way to add commands: no actions (verbs). A command has no current state to display
  (Figure 4-45). Don't put choices that belong in pull-down menus in a pop-up.
- Because pop-up choices aren't always visible, its items shouldn't have keyboard equivalents.

#### Standard Pop-Up Menus

- The standard pop-up menu is a rectangle with a one-pixel border and a one-pixel drop shadow, with a
  downward-pointing triangle like the scrolling-menu indicator (Figure 4-46).
- Pressing on the menu or its label hides the triangle and shows the other choices; on release the triangle comes back.
  An exploratory press to see what is there doesn't select a new value.
- While open its title is inverted, so it is clear which of several nearby pop-ups is in use. The open menu shows a
  checkmark beside the current choice. A new choice shows as the current value after it closes (Figure 4-47).
- Use the same font closed and open; a different look breaks the illusion of one object that expands and contracts.
  Best is 12-point Chicago plain; any other font goes in both states. Use 12 point in most cases; 9 point in rare
  cases, which may not localize (Figure 4-48).
- Keep the illusion of one object: ideally the same width open and closed; wider when open is fine; never narrower when
  open (Figure 4-49).
- The control definition function gives the right look. A custom pop-up keeps as much of the standard look as possible;
  always draw the triangle, or nothing shows that the text is a pop-up (Figure 4-50).

#### Type-In Pop-Up Menus

- A type-in pop-up shows likely choices and lets the user type one you can't anticipate. All preset choices stay
  visible so they can be chosen with the mouse; typing is an extra option, not a requirement. Check and give feedback
  on typed data as for a text field.
- If the typed value is already in the menu, check that item. When the menu opens, highlight the text in the box and
  the matching item, so a quick look doesn't wipe out the previous value and choosing an item visibly replaces the
  text. The title need not be highlighted (Figure 4-51).
- If the typed value matches no item, add it as the first item, separated from the standard values by a gray or dotted
  line. It disappears when the user picks a standard value. This separates always-available values from the temporary
  typed one (Figure 4-52).

#### Tear-Off Menus and Palettes

- A tear-off menu can be dragged off the menu bar by pressing on the title and dragging past the menu's edge; these are
  usually called palettes. Palettes can also be part of a document window, and can pop up from an item in a tear-off
  menu. Use them for sets of colors, patterns or tools, shown as icons, patterns, characters or drawings
  (Figure 4-53).

#### Tear-Off Menus

- A tear-off menu moves around the screen like a window; it saves space and leaves a larger workspace than a fixed
  palette in the window. Users can leave it in the menu bar, or tear it off and close it.
- Dragging it three pixels away from the menu bar detaches it to float on the desktop. It stays available from the menu
  bar. Tearing it off again while a copy floats removes the floating copy: only one copy at a time (Figure 4-54).
- Choosing from it works like any menu. Show the current selection: highlight the current tool; outline the current
  pattern or color and include a preview area. A click on a new item selects it; for text items such as buttons a
  single click selects.
- Give tracking feedback: each item is highlighted or outlined under the pointer. Only one item is active at a time. It
  behaves the same attached or torn off.
- It behaves like a utility window: draggable, closed with a close box; drag region with a 25 percent black-and-white
  pattern; always on top of document windows. With several torn off, order them by user actions (Figure 4-55).

#### Palettes

- A palette holds icons, patterns, colors, characters or drawings that represent operations.
- Show the current selection (highlight the tool; outline the pattern or color, with a preview area). A click changes
  the selection. Give tracking feedback under the pointer; only one item active at a time. One palette serving several
  windows reflects the active window's settings (Figure 4-56).
- For tools or patterns, the pointer shape may change to show the current selection; a click on another item changes it
  at once (Figure 4-57).
- A tool palette that is part of a window goes on the left side or along the top under the title bar, away from
  standard controls; never where scroll bars or the close box are expected (Figure 4-58).
- A palette in a window takes content area and may be partly hidden when the window shrinks; a palette outside takes
  desktop space.

## What still holds

- Select, then act: commands apply to the current selection; a menu shows what can be done to it.
- See-and-point: commands are found by looking, so every command stays visible, dimmed when unavailable, never hidden.
- Item names: verbs for commands, adjectives for attributes; short; no arbitrary marks or decorative styles.
- The ellipsis means "needs more input before it runs", not "opens a window" and not "may warn you".
- Check for whole-selection state, dash for mixed state; a checked single item is not a way to show whether a feature
  is on.
- Toggled items: two opposite items when there is room; otherwise an unambiguous verb pair (Show / Hide).
- Group logically, separate with standard dividers, never use a dimmed item as a divider.
- One submenu level at most, used sparingly, best for attributes.
- Pop-up (select): one value from 5 to 12 options; radios below that, a list above; never actions, multiple choice,
  submenus or shortcuts; same font and never narrower when open; always show the indicator.
- A combo box shows typed values that are not in the list apart from the preset ones.
- Long operations give feedback scaled to their length and run in the background.
- Not taken: 12-point Chicago, gray and dotted dividers, one-pixel drop shadows, inverted titles, 25 percent patterns,
  watch cursors, the diamond notification mark, tear-off menus and the 9-inch screen budget.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| 1992-menus-01 | Menus list commands, attributes or states that people can browse without acting | adopt | Usage section of the menu page | menu |
| 1992-menus-02 | Select an object first, then choose a command that acts on it | adopt | Principle of selection plus action; menu items act on the current selection | principles, menu |
| 1992-menus-03 | See-and-point: commands are visible so people need not remember them | adopt | | principles |
| 1992-menus-04 | The menu bar is a stable place for commands, always at the top of the screen | adapt | Only for a desktop app that draws a menu bar; otherwise the top bar is the stable place (current HIG, components/menu.md menu-89) | app-shell |
| 1992-menus-05 | Nothing ever covers the menu bar | adapt | Nothing covers the top bar region except a scrim of a modal dialog | app-shell |
| 1992-menus-06 | The menu bar always holds Apple, File, Edit, Help and Application menus with fixed titles | leave | superseded by the current HIG: reference/components/menu.md; the order is App, File, Edit, Format, View, app menus, Window, Help (menu-89) | app-shell |
| 1992-menus-07 | Standard menu titles are icons (Apple, Help, Keyboard, Application) | leave | outside the desktop-only scope; OS menu bar items the system's apps never draw | app-shell |
| 1992-menus-08 | Only as many menus as fit on the smallest supported screen; leave room for localization and add-ons | adapt | Size the top bar and any menu bar for the narrowest supported window; narrower windows show less (layout page) | app-shell, layout |
| 1992-menus-09 | Menu titles stay constant | adopt | | app-shell, menu |
| 1992-menus-10 | A menu title is one word naming the category of its commands | adopt | Matches current HIG one-word titles | menu, writing |
| 1992-menus-11 | Choose titles that still fit when translated into longer languages | adopt | | writing |
| 1992-menus-12 | A menu whose items are all unavailable keeps its title, dimmed, and still opens | adopt | Trigger stays openable (components/menu.md menu-13) | menu, interaction |
| 1992-menus-13 | A full-screen presentation that hides the menu bar shows a visible way back | adapt | Current form: full-screen keeps a visible exit control and Escape (apple-foundations/going-full-screen.md) | app-shell |
| 1992-menus-14 | Nothing happens until an item is chosen; looking is free | adopt | Opening a menu never runs anything | menu |
| 1992-menus-15 | Press-drag-release menu tracking with the button held | leave | superseded by the current HIG: reference/components/menu.md; click to open, click to choose, keyboard routes | menu |
| 1992-menus-16 | Moving off the menu and releasing closes it without running anything | adapt | A click outside closes the menu and runs nothing (menu-82) | menu, popover-dialog |
| 1992-menus-17 | Each item highlights as the pointer passes over it | adopt | Hover fill from the interaction page | interaction |
| 1992-menus-18 | A chosen item blinks briefly before the menu closes | leave | superseded by the current HIG: reference/apple-foundations/motion.md; menus close at once, no blink | motion |
| 1992-menus-19 | Keep the menu title highlighted until the operation is complete | leave | superseded by the current HIG: reference/components/menu.md; the trigger's pressed look ends when the menu closes, progress shows elsewhere | menu |
| 1992-menus-20 | Give feedback for the length of an operation: cursor for short, status dialog for longer, background for long | adapt | Inline spinner for short waits, progress bar with text for longer, background task with a message for long (apple-foundations/loading.md) | progress, motion |
| 1992-menus-21 | Show more visible feedback when the user may have switched away | adopt | A finished background task posts a message, not only a cursor change | messages |
| 1992-menus-22 | Show a progress message sooner for work people wait on (about 4 s) than for work they don't (about 8 s) | adapt | The motion page's "waiting shows progress" rule; use its threshold, raise it only for work nobody waits on | motion, progress |
| 1992-menus-23 | When a command opens a dialog with editable text, Edit and other menus stay usable | adopt | Cut, Copy, Paste work in dialog fields | popover-dialog |
| 1992-menus-24 | Items usually act on the current selection, some on the whole document or window | adopt | | menu |
| 1992-menus-25 | Name commands with verbs or verb phrases | adopt | menu-07 | menu, writing |
| 1992-menus-26 | Name attribute items with adjectives that fit "Change the selection to ..." | adopt | | menu, writing |
| 1992-menus-27 | Use one word for an item name when possible | adapt | Short labels; a verb and its object is allowed (writing page) | writing |
| 1992-menus-28 | Title-case item names | adapt | Sentence case, owned by the writing page (menu-08) | writing |
| 1992-menus-29 | Items in 12-point Chicago, the system font | leave | superseded by the current HIG: reference/apple-foundations/typography.md; items are 14 px body text (menu-32) | typography |
| 1992-menus-30 | An unavailable item is dimmed and does not highlight under the pointer | adapt | Dimmed with the disabled colour; it still takes keyboard focus but its activation is ignored (menu-12) | interaction, menu |
| 1992-menus-31 | Group items logically, related to each other and to the menu title | adopt | menu-23 | menu |
| 1992-menus-32 | Most-used items first, least-used last, but groups that make sense come first | adopt | menu-20, menu-24 | menu |
| 1992-menus-33 | Keep actions with actions and attributes with attributes | adopt | | menu |
| 1992-menus-34 | Group interdependent attributes as exclusive or accumulating sets; a Plain-style item clears the accumulating set | adopt | menu-44 | menu |
| 1992-menus-35 | Use enough dividers to group, not so many the menu fragments | adopt | Up to about three groups in a context menu (menu-27) | menu, divider |
| 1992-menus-36 | Use the standard divider between groups | adapt | 1 px `--rule` line with 4 px above and below (menu-25) | divider, menu |
| 1992-menus-37 | Gray line on colour screens, dotted line on black-and-white | leave | superseded by the current HIG: reference/apple-foundations/materials.md; one solid 1 px rule | divider |
| 1992-menus-38 | Never use a dimmed item as a divider | adopt | Dividers are `role="separator"` and never items | menu, accessibility |
| 1992-menus-39 | Only standard marks in menus: check, dash, ellipsis | adopt | Plus the submenu triangle and shortcut text | menu |
| 1992-menus-40 | A check marks a setting that applies to the whole selection | adopt | menu-41 | menu |
| 1992-menus-41 | In an exclusive group, one item is checked and the check moves to a new choice | adopt | `menuitemradio` (menu-45) | menu, checkbox-radio |
| 1992-menus-42 | In an accumulating group, each item in effect is checked | adopt | `menuitemcheckbox` (menu-45) | menu, checkbox-radio |
| 1992-menus-43 | A dash marks an attribute that applies to part of the selection | adopt | Dash in the check slot, `aria-checked="mixed"` (menu-47) | menu, checkbox-radio |
| 1992-menus-44 | Checks and dashes may appear together in one menu | adopt | | menu |
| 1992-menus-45 | Ellipsis after an item means it needs more input before it runs | adopt | menu-10 | menu, writing |
| 1992-menus-46 | Use the ellipsis character, not three periods | adopt | U+2026 in labels | writing |
| 1992-menus-47 | No ellipsis on a command that runs at once | adopt | | menu, writing |
| 1992-menus-48 | No ellipsis just because a window opens (Get Info) | adopt | | menu, writing |
| 1992-menus-49 | No ellipsis on a command that only sometimes shows a warning | adopt | | menu, writing |
| 1992-menus-50 | Diamond mark beside a background app in the Application menu, alternating icon in the menu bar | leave | outside the desktop-only scope; OS notification mark | messages |
| 1992-menus-51 | Notify with a sound and an alert as other techniques | adapt | Notify with a message (icon, word, colour), not a sound or a blocking alert (apple-foundations/managing-notifications.md) | messages |
| 1992-menus-52 | No nonstandard marks or arbitrary symbols in items | adopt | Item icons only by the icons-sparingly rule (menu-16) | menu, icons |
| 1992-menus-53 | Show text styles on item names only in a Style menu | adopt | | menu, typography |
| 1992-menus-54 | Outline style marks installed or scalable sizes in the Size menu | leave | outside the desktop-only scope; bitmapped versus TrueType font sizes | typography |
| 1992-menus-55 | Style items toggle: first choice sets, second reverses | adopt | | menu |
| 1992-menus-56 | Don't use text styles to carry non-style information | adopt | | menu |
| 1992-menus-57 | Don't pack menus with marks and styles; plain text and standard marks only | adopt | | menu |
| 1992-menus-58 | Give keyboard shortcuts to the most-used items only | adopt | | menu |
| 1992-menus-59 | Three kinds of toggled item: changing name, single check, pair of opposite items | adopt | | menu |
| 1992-menus-60 | With room, use two opposite items set off by dividers, checking the active one | adapt | Current HIG: list both and make only the applicable one available (menu-43) | menu |
| 1992-menus-61 | Without room, one item whose verb changes to its opposite | adopt | Show sidebar / Hide sidebar (menu-42) | menu, writing |
| 1992-menus-62 | Toggled names are unambiguous verbs ("Turn Grid On", not "Grid On" or "Use Grid") | adopt | menu-42 | writing |
| 1992-menus-63 | Never show a feature's on/off state only by a check on one ambiguous item | adapt | A check is allowed on an attribute item; for a feature like a grid or sidebar use Show/Hide, and the feature's state is visible on screen | menu |
| 1992-menus-64 | Changes to content or workspace are visible on screen, not hidden in a menu | adopt | | principles |
| 1992-menus-65 | A menu holds about eight to twelve items before it becomes hard to use | adopt | Guidance for the menu page's length rule (menu-28) | menu |
| 1992-menus-66 | Scrolling menus only for user-extended menus such as fonts | adopt | Exception for user or generated content (menu-28) | menu |
| 1992-menus-67 | Scroll indicators at the top and bottom of a long menu | adapt | A long menu scrolls inside itself with a visible scrollbar (menu-29) | menu |
| 1992-menus-68 | A reopened scrolling menu starts at its top | adopt | | menu |
| 1992-menus-69 | A submenu opens after a brief delay when the pointer rests on its item | adopt | The motion page sets the delay | menu, motion |
| 1992-menus-70 | Mark a submenu item with a right-facing triangle | adopt | 14 px triangle, not a chevron (menu-39) | menu, icons |
| 1992-menus-71 | Submenus add complexity; use one only when a plain menu won't do | adopt | menu-33 | menu |
| 1992-menus-72 | Put a submenu in a menu logically related to its choices | adopt | | menu |
| 1992-menus-73 | If there is room, a top-level menu beats a submenu | adopt | | menu, app-shell |
| 1992-menus-74 | Fonts get their own menu, never mixed with other items | adopt | Only for apps with font choice | menu |
| 1992-menus-75 | Submenus work best for attributes; the parent item names the set | adopt | menu-40 | menu |
| 1992-menus-76 | Shortcuts may be on items in a main menu or a submenu | adopt | | menu |
| 1992-menus-77 | Never more than one level of submenus | adopt | menu-34 | menu |
| 1992-menus-78 | A pop-up menu chooses one value from mutually exclusive choices in a dialog or window | adopt | The select component (select-01) | select |
| 1992-menus-79 | A pop-up has a visible label to its left | adapt | Label above (default) or left (toolbar), no trailing colon (select-13, select-15) | select, text-field |
| 1992-menus-80 | A pop-up is a rectangle with a drop shadow, showing the current value and a triangle | adapt | Outlined field with `--cut-s` corner, current value in full, up-down triangle indicator (select-17, select-20) | select, shape |
| 1992-menus-81 | Choosing an item makes it the current value; leaving the list keeps the old value | adopt | Escape or click outside keeps the value | select |
| 1992-menus-82 | Use a pop-up when not all choices need to be visible | adopt | select-03 | select |
| 1992-menus-83 | Use a pop-up for 5 to 12 items; above 12 use a scrolling list | adapt | Select from about six options; a very large set uses a searchable list (select-04, select-05) | select |
| 1992-menus-84 | Use radio buttons for a few choices | adopt | Two to five options are radios (select-04) | select, checkbox-radio |
| 1992-menus-85 | Never a pop-up for multiple selection or accumulating attributes; use checkboxes or a menu with checks | adopt | select-09 | select, checkbox-radio |
| 1992-menus-86 | Never a hierarchical pop-up | adopt | select-02 | select |
| 1992-menus-87 | No commands in a pop-up; it holds nouns or adjectives | adopt | select-02 | select, menu |
| 1992-menus-88 | No keyboard shortcuts on pop-up items | adopt | | select |
| 1992-menus-89 | One-pixel border and one-pixel drop shadow | leave | superseded by the current HIG: reference/apple-foundations/materials.md; 1 px border, no shadow on the field | select |
| 1992-menus-90 | The indicator disappears while the list is open | leave | superseded by the current HIG: reference/components/select.md; the indicator never changes when the list opens (select-21) | select |
| 1992-menus-91 | An exploratory press does not change the value | adopt | Opening never changes the value | select |
| 1992-menus-92 | While open, the title is inverted to show which pop-up is in use | adapt | The field shows its open state (`aria-expanded`, focus ring); no inverted label | select, interaction |
| 1992-menus-93 | The open list checks the current value | adopt | select-25 | select |
| 1992-menus-94 | The same font in the closed and open states | adopt | Field and list both 14 px body | select, typography |
| 1992-menus-95 | 12-point Chicago, 9 point only rarely | leave | superseded by the current HIG: reference/apple-foundations/typography.md; the system's size tokens | typography |
| 1992-menus-96 | The open list is never narrower than the closed field; wider is allowed | adopt | select-28 | select |
| 1992-menus-97 | A custom pop-up always shows its indicator | adopt | | select |
| 1992-menus-98 | A type-in pop-up offers preset choices plus free typing, typing optional | adopt | Combo box (select-07) | select, text-field |
| 1992-menus-99 | Check and give feedback on typed values as for a text field | adopt | Text-field validation rules | text-field |
| 1992-menus-100 | A typed value that matches an item checks that item; opening highlights the text and the item | adopt | | select |
| 1992-menus-101 | A typed value not in the list appears first, apart from the presets, and goes when a preset is picked | adapt | Current HIG: a custom value is not added to the list (select-07); show it in the field only | select |
| 1992-menus-102 | Tear-off menus detach from the menu bar (three pixels) and float, one copy at a time | leave | outside the desktop-only scope; the system has no tear-off menus | menu |
| 1992-menus-103 | Palettes hold tools, colours or patterns as icons or drawings | adapt | A tool group in a toolbar or panel with labelled icon buttons | tool-page, panel |
| 1992-menus-104 | Show the current tool or swatch as selected; outline a selected swatch and show a preview | adopt | Selected look from the interaction page, never colour alone | interaction, tool-page |
| 1992-menus-105 | Hover feedback on every palette item; one active at a time | adopt | | interaction |
| 1992-menus-106 | A click on another item changes the selection at once | adopt | | interaction |
| 1992-menus-107 | One palette serving several windows reflects the active window | adopt | An inspector panel follows the active document | panel |
| 1992-menus-108 | The pointer shape may show the current tool | adopt | Only in drawing tools | tool-page |
| 1992-menus-109 | Floating palettes stay above documents, with a drag region patterned 25 percent and a close box | leave | superseded by the current HIG: reference/apple-foundations/materials.md; no patterned drag regions, panels are docked | panel, elevation |
| 1992-menus-110 | A tool palette in a window goes on the left or along the top, away from standard controls | adopt | Tool rail at the left or toolbar under the top bar | tool-page, app-shell |
| 1992-menus-111 | A palette in the window costs content space; one outside costs screen space | adopt | Weigh it when choosing a docked panel | panel |
