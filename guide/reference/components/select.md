---
session_id:
  - 702eec7a-648c-49b5-bac2-3e5dde9cdd4a
component: select
title: Select
sources:
  apple:
    - title: Pop-up buttons
      url: https://developer.apple.com/design/human-interface-guidelines/pop-up-buttons
    - title: Pickers
      url: https://developer.apple.com/design/human-interface-guidelines/pickers
    - title: Combo boxes
      url: https://developer.apple.com/design/human-interface-guidelines/combo-boxes
  material:
    - title: Menus – Overview
      url: https://m3.material.io/components/menus/overview
    - title: Menus – Specs
      url: https://m3.material.io/components/menus/specs
    - title: Menus – Guidelines
      url: https://m3.material.io/components/menus/guidelines
    - title: Menus – Accessibility
      url: https://m3.material.io/components/menus/accessibility
    - title: Text fields – Overview
      url: https://m3.material.io/components/text-fields/overview
    - title: Text fields – Specs
      url: https://m3.material.io/components/text-fields/specs
    - title: Text fields – Guidelines
      url: https://m3.material.io/components/text-fields/guidelines
    - title: Text fields – Accessibility
      url: https://m3.material.io/components/text-fields/accessibility
    - title: Filled select tokens
      url: https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-filled-select.scss
    - title: Outlined select tokens
      url: https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-outlined-select.scss
    - title: Filled autocomplete tokens
      url: https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-filled-autocomplete.scss
    - title: Outlined autocomplete tokens
      url: https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-outlined-autocomplete.scss
---

# Select: reference notes

In this system a select is a field that shows one chosen value and opens a list of options to pick another. It is a text-field-shaped control (the `c-input c-select` classes) whose list is a menu-like surface. Apple's matching pages are the pop-up button (one value from a flat list; the select itself), the picker (scrolling lists of values; its advice on list length applies) and the combo box (a text field joined to a list, where typing a custom value is allowed). Material has no select page: its select is a text field that opens a menu, the "exposed dropdown menu", now just called a menu; the menus pages and the text fields pages are read for it, and the `filled-select`, `outlined-select`, `filled-autocomplete` and `outlined-autocomplete` token files give the numbers. Menu rules shared with this component (item rows, check, dividers, keyboard) live in `menu.md`; text field rules (label, help, error) live in the text-field note.

The system today, from `pages_components.py` (`select` page, `_sel`, `_opt`, `_sel_list`) and the CSS (`.c-select` in `tokens-components.css`; `.x-sel-list`, `.x-opt`, `.x-sel-face`, `.x-tri-mark` in `components.extra.css`): a select is a `.c-input` (32 px, small 28 px, 1 px `--rule-strong` border, `--cut-s` corner, 12 px side padding) with `appearance: none`, 30 px of end padding and an inline SVG indicator, 14 px, 8 px from the end, colour `#5E5E5E` (`--text-muted`). The indicator is two filled triangles, one pointing up and one down, drawn as `M5 6.5h6L8 3z M5 9.5h6L8 13z`. It is not a chevron (a chevron is an open V stroke) and it is not an expand or collapse mark: it says "pick from a list", and the select has no open or closed form that the mark changes. The open list is `.x-sel-list`: `--surface`, 1 px `--rule`, `--cut-m`, `--depth-raised`, 4 px padding, rows 32 px (`--size-menu-item`) with a 16 px check column in `--accent`, `--sunken` fill on the marked row, weight 500 on the chosen one. The page says the list opens below the field, 4 px away, and above when there is no room. The page's variants are Default (label above), Toolbar (small, label on the left) and No default (placeholder in `--text-faint`). Its states are rest, focus, error and disabled. Gaps today: no search, no type-ahead in the demo, no long-list scrolling rule, no help text, no multi-select rule, no Home/End.

## Apple

### Usage
- Pop-up button: "displays a menu of mutually exclusive options". After people choose an item the menu closes and the button can update its content to show the current selection.
- Use it for "a flat list of mutually exclusive options or states" that affects the content or the surrounding view. Use a pull-down button (the menu) instead to offer a list of actions, to let people select multiple items, or to include a submenu.
- Use it when space is limited and not every option needs to show all the time: "a space-efficient way to present a wide array of choices".
- Picker: "displays one or more scrollable lists of distinct values that people can choose from", for single or multipart values. Date pickers add a calendar view and numeric entry.
- Combo box: "combines a text field with a pull-down button in a single control". People can type a custom value or click the button to choose from predefined values; a custom value is not added to the list.
- Choosing by list length (Pickers): a picker suits medium-to-long lists; a short list is better as a pull-down button (a picker adds too much visual weight); a very large set is better as a list or table, which can adjust in height and (tables) have an index for jumping to a section.

### Anatomy
- Pop-up button: the button showing the current value (or the default), an introductory label or button label giving context, and the menu of items. An optional Custom item and explanatory text below the list.
- Combo box: introductory label (title-style capitalisation, ending in a colon), a text field with a default value, and the pull-down button with the list.
- Picker: one or more scrolling lists (wheels in iOS and watchOS), the selected value in the centre.
- Menu items in the list follow the menus rules: checkmark for the current item at the leading edge (Apple's menus page), labels and icons (see `menu.md`).

### Variants and styles
- Pop-up button (flat list, one choice), combo box (list plus free text), picker (scrolling list or wheel), date picker (macOS: textual or graphical; iOS and iPadOS: compact, inline, wheels, automatic; modes date, time, date and time, countdown timer).
- Pop-up within a popover or modal in iPadOS in place of a disclosure indicator.

### States
- Current selection shown in the button; default item shown when nothing is chosen.
- Open (menu showing), closed. The pages give no hover, focus, disabled or error rules for pop-up buttons; general control states apply.

### Behaviour
- Choosing an item closes the menu; the button updates to the selection.
- The default selection: "If people haven't made a selection yet, it shows the default item you specify."
- Combo box: typing a custom value is allowed and it is not added to the list; clicking the button shows the list.
- Picker: displayed in context "below or in proximity to the field people are editing", typically at the bottom of a window or in a popover; do not switch views to show it.
- The Apple page text does not state where the macOS pop-up menu opens relative to the button. Native macOS opens the list over the button with the current item under the pointer; that detail was in the brief for this task and is not on the page.
- Pull-down and pop-up buttons share the menu rules: unavailable items dimmed, ellipsis for more input, separators, and so on (see `menu.md`).

### Best practices
Pop-up button
- **Use a pop-up button to present a flat list of mutually exclusive options or states.**
- **Provide a useful default selection.** If people have not chosen yet, the button shows the default you specify; make the default something most people want.
- **Give people a way to predict the options without opening it**: an introductory label, or a button label that describes the effect.
- **Consider a pop-up button when space is limited** and you do not need all options visible.
- **If necessary include a Custom option** for items needed only sometimes, to avoid cluttering the interface. Explanatory text below the list can help people understand the options.
- iPadOS: within a popover or modal, consider a pop-up button in place of a disclosure indicator when there is a fairly small, well-defined set of options.

Picker
- **Consider a picker for medium-to-long lists.** Use a pull-down button for a short list.
- **Use predictable, logically ordered values** (an alphabetised list of countries) so people can move through hidden values quickly.
- **Avoid switching views to show a picker**; show it in context.
- **Consider less granularity for minutes in a date picker.** The default minute list is 60 values (0 to 59); an interval may be larger as long as it divides evenly into 60 (quarter-hour: 0, 15, 30, 45).
- Compact date picker (iOS) when space is constrained: a button showing the current value in the accent colour, which opens a modal calendar view; macOS date picker textual style for limited space and specific entries, graphical for browsing days or ranges.

Combo box
- **Populate the field with a meaningful default value from the list.** The field can be empty, but a default that refers to the hidden choices is best; it need not be the first item.
- **Use an introductory label** that says what kind of items to expect; title-style capitalisation, ending with a colon.
- **Provide relevant choices**: both the freedom of a custom value and the convenience of likely choices.
- **Make sure list items are not wider than the text field**, or the field may truncate them, which is hard to read.

### Do and don't
- Do give a mutually exclusive, flat list; don't use it for actions, multiple selection or a submenu (those are a pull-down button).
- Do show a default; do give context before opening.
- Do keep a short list as a pull-down or visible buttons; don't use a picker for it.
- Do use a list or table, not a picker, for a very large set.
- Do keep list items no wider than the field in a combo box.

### Measurements
- Minute interval must divide evenly into 60 (default 60 values, 0 to 59).
- No pixel sizes for the pop-up button, picker or combo box are given on these pages.

### Accessibility
- The pages carry no explicit accessibility section. Related points: the button shows the current value, an introductory label gives context, predictable order helps, and the labelled control means a screen reader reads label then value.

### macOS
- Pop-up button, combo box (AppKit `NSComboBox`, macOS only) and date picker (textual or graphical) are all available; combo boxes are not supported in iOS, iPadOS, tvOS, visionOS or watchOS.
- Developer pointers: `NSPopUpButton` (a pop-up button when `pullsDown` is false), `NSDatePicker`.

### Other platforms
- iOS, iPadOS: pop-up button available (iPadOS popover guidance above); date picker styles compact, inline, wheels, automatic, and four modes.
- watchOS: wheel pickers moved with the Digital Crown; a navigation link shows a picker as a button for longer lists. tvOS: picker via SwiftUI. visionOS: no extra picker guidance; pop-up has no additional notes. Pop-up buttons are not supported in tvOS or watchOS.

### Rules in full

Every rule the page states as a bold lead, word for word with its explanation, from the page body and its macOS section (other platforms are summarised above).

#### Pop-up buttons (https://developer.apple.com/design/human-interface-guidelines/pop-up-buttons)

*Best practices*

- **Use a pop-up button to present a flat list of mutually exclusive options or states.** A pop-up button helps people make a choice that affects their content or the surrounding view. Use a pull-down button instead if you need to:
- **Provide a useful default selection.** A pop-up button can update its content to identify the current selection, but if people haven’t made a selection yet, it shows the default item you specify. When possible, make the default selection an item that most people are likely to want.
- **Give people a way to predict a pop-up button’s options without opening it.** For example, you can use an introductory label or a button label that describes the button’s effect, giving context to the options.
- **Consider using a pop-up button when space is limited and you don’t need to display all options all the time.** Pop-up buttons are a space-efficient way to present a wide array of choices.
- **If necessary, include a Custom option in a pop-up button’s menu to provide additional items that are useful in some situations.** Offering a Custom option can help you avoid cluttering the interface with items or controls that people need only occasionally. You can also display explanatory text below the list to help people understand how the options work.

#### Pickers (https://developer.apple.com/design/human-interface-guidelines/pickers)

*Best practices*

- **Consider using a picker to offer medium-to-long lists of items.** If you need to display a fairly short list of choices, consider using a pull-down button instead of a picker. Although a picker makes it easy to scroll quickly through many items, it may add too much visual weight to a short list of items. On the other hand, if you need to present a very large set of items, consider using a list or table. Lists and tables can adjust in height, and tables can include an index, which makes it much faster to target a section of the list.
- **Use predictable and logically ordered values.** Before people interact with a picker, many of its values can be hidden. It’s best when people can predict what the hidden values are, such as with an alphabetized list of countries, so they can move through the items quickly.
- **Avoid switching views to show a picker.** A picker works well when displayed in context, below or in proximity to the field people are editing. A picker typically appears at the bottom of a window or in a popover.
- **Consider providing less granularity when specifying minutes in a date picker.** By default, a minute list includes 60 values (0 to 59). You can optionally increase the minute interval as long as it divides evenly into 60. For example, you might want quarter-hour intervals (0, 15, 30, and 45).

*Platform considerations > macOS*

- **Choose a date picker style that suits your app.** There are two styles of date pickers in macOS: textual and graphical. The textual style is useful when you’re working with limited space and you expect people to make specific date and time selections. The graphical style is useful when you want to give people the option of browsing through days in a calendar or selecting a range of dates, or when the look of a clock face is appropriate for your app.

#### Combo boxes (https://developer.apple.com/design/human-interface-guidelines/combo-boxes)

*Best practices*

- **Populate the field with a meaningful default value from the list.** Although the field can be empty by default, it’s best when the default value refers to the hidden choices. The default value doesn’t have to be the first item in the list.
- **Use an introductory label to let people know what types of items to expect.** Generally, use title-style capitalization for labels and end them with a colon. For related guidance, see Labels.
- **Provide relevant choices.** People appreciate the ability to enter a custom value, as well as the convenience of choosing from a list of the most likely choices.
- **Make sure list items aren’t wider than the text field.** If an item is too wide, the text field might truncate it, which is hard for people to read.

## Material

### Usage
- Material has no select page. The select is a menu opened from a text field: "Dropdown menu and exposed dropdown menu are now both referred to as menu, since they differ only in the element which opens the menu surface."
- Menus are used for "text field dropdown menus" and "select menus", among overflow and context menus. A menu takes less space than a set of radio buttons or chips.
- A menu can open from a text field; "the dropdown arrow indicates that a text field has a nested selection component".
- A menu can include a text field to filter options ("also known as autocomplete"): as someone types, the list filters to relevant results, helping people find an option in a long list.
- Text fields: "Use a text field when someone needs to enter text into a UI." Both variants have the same functionality; choose the variant by style (works with the visual style, meets the UI's goals, is distinct from buttons and surrounding content).

### Anatomy
- Select (text field plus menu): container, label text, optional leading icon, input text (the chosen value), trailing dropdown icon, active indicator (filled) or outline (outlined), supporting text; then the menu container with list items, optional leading and trailing icons, and dividers.
- Filled text field (ten parts): container, leading icon, label in empty field, label in populated field, trailing icon, focused active indicator, caret, input text, supporting text, enabled active indicator.
- Outlined text field (nine parts): enabled container outline, label in empty field, leading icon, label in populated field, trailing icon, focused container outline, caret, input text, supporting text.
- Icons in a text field: icon signifier, valid or error icon, clear icon, voice input icon, **dropdown icon** (a dropdown arrow shows a nested selection component), image.

### Variants and styles
- **Filled select**: filled container, rounded top corners and square bottom corners, bottom active indicator.
- **Outlined select**: outlined container with rounded corners, outline 1px.
- **Autocomplete** (filled or outlined): a select with a typed query that filters the list.
- Single-select menu (one at a time; the previous one is unselected) and multi-select menu (many selected; stays open until dismissed).
- If both text field variants are used in a UI, separate them by region: not next to each other or in the same form.

### States
- Text field states: enabled, focused, hovered, disabled, each empty or populated; error states: enabled, focused, hovered, each empty or populated.
- Menu items: enabled, disabled, hovered, focused, pressed, and selected; the trigger stays visually the same when the menu opens, with a pressed state added.
- Error messages replace supporting text until fixed. "It's strongly recommended to show an error icon when the text field is in the error state": a second visual indicator for people with visual impairments and colour blindness.
- A read-only text field is styled like a regular one and clearly labelled read-only.

### Behaviour
- A menu opens when a person selects a text field (or icon, button); it appears in front of all permanent UI, normally below, next to or in front of the element; if it would be cut off it repositions left, right or above. A menu opened at the top of the screen expands downwards.
- Menus scroll when all items cannot show, with a persistent scrollbar; no gaps in a scrolling menu; use dividers instead. Text fields with dropdown menus use dividers.
- Filtering: items ease into new positions as the list filters.
- Label text is always visible: it rests in the middle of an empty field and moves to the top when the field is selected. It should not be truncated or wrap to several lines.
- Supporting text conveys extra information, ideally one line; it may be persistently visible or visible only on focus. Replace it with error text when validation fails so new lines do not bump the layout; if one error is possible, say how to avoid it, if several, how to avoid the most likely.
- Keyboard (menus): Tab focuses the menu or field; Space or Enter opens a closed menu and selects an item in an open one; Up or Down arrow opens a closed menu and moves focus in an open one; Left and Right arrows open or close a submenu; a letter moves focus to the next item starting with that letter; Escape closes. First item takes focus on open. Text fields: Tab lands on a non-disabled field.
- Exiting: select an option, press Escape or click outside. Where focus goes next depends on the app.
- Input: single-line fields scroll sideways as text passes the right edge (not relevant to a select, which shows a chosen value).

### Best practices
- Every text field needs a label, always visible, aligned with the input text, short and not truncated; an adjacent label is allowed if aligned to the leading edge of the container.
- Required fields: asterisk next to the label, explained in supporting text or once at the start of the form; indicate all required fields; the asterisk matches the colour of required text.
- Keep labels and error messages brief and easy to act on; make state visible at a glance; make text fields look interactive.
- Show an error icon in the error state; swap supporting text for error text, do not add both; leave room for wrapped errors.
- Use more than colour to mark selection in the list (check, shape, colour).
- Text fields should not span the whole width of a large screen; set a minimum and maximum width.
- Avoid applying density by default; it lowers targets below 48 x 48 CSS pixels. Offer density as a choice with targets of 48 x 48 CSS pixels to revert it.
- Do not put buttons or switches inside list items.

### Do and don't
- Do swap supporting text with error text; don't show both (layout shift).
- Do keep the container outline at 3:1 contrast to the background; don't choose colours that fail 3:1.
- Do separate filled and outlined variants by region; don't mix them in one form.
- Don't truncate or wrap label text.
- Don't make a text field span a large screen's full width.

### Measurements
Filled and outlined text field (specs, dp):

| Attribute | Filled | Outlined |
|---|---|---|
| Container height | 56 | 56 |
| Top and bottom padding | 8 | (not listed) |
| Left and right padding, no icons | 16 | 16 |
| Left and right padding, with icons | 12 | 12 |
| Padding between icons and text | 16 | 16 |
| Supporting text and counter top padding | 4 | 4 |
| Padding between supporting text and counter | 16 | 16 |
| Populated label text left and right padding | (not listed) | 4 |
| Target size | 56 | 56 |

Menu list item (select menu tokens): height 48 px; leading and trailing icons 24 px; divider 1 px; container corner extra small, 4 px. Baseline menu: width 112dp to 280dp; padding 12dp; icon 24dp (see `menu.md`). Leading icon in an autocomplete field 20 px, in a select 24 px.

### Accessibility
- Users must be able to navigate to and activate a field with assistive technology, enter information, understand supporting and error messages, and select interactive icons.
- The accessibility label of a text field equals its label; assistive technology reads the label then the component's role. An interactive trailing icon's label says its function; a non-interactive icon such as the error icon is labelled "Error".
- With an error, the role "alert" applies and the message becomes the label text; with both supporting and error text, supporting text comes first, then error text. A required field's label includes the asterisk and supporting text.
- Menu items: the accessibility label equals the item text; web role "Menu item"; icons are decorative.
- Selection: at least 3:1 contrast between selected and unselected items, plus another cue such as a checkmark. Disabled items can take focus. Dividers and gaps cannot.
- Container outline contrast at least 3:1.

### Tokens
Values from the select and autocomplete token files (v0_192, web, light). Shared by all four: menu container surface container, level 2, shadow colour shadow, corner extra small (4 px); divider surface variant, 1 px; list item height 48 px; list item label label large (14 px on 20 px, weight medium) in on surface; selected list item container surface container highest; leading and trailing icons 24 px in on surface variant; cascading menu indicator icon (submenu marker) 24 px in on surface variant.

**Filled select** (text field part):
- Container surface container highest, shape corner extra small top (top corners only).
- Active indicator 1 px on surface variant at rest; hover on surface, 1 px; focus primary, 2 px; disabled on surface, 1 px at 0.38; error: error colour, hover on error container.
- Input text body large (16 px on 24 px), on surface; label body large on surface variant, populated label body small; supporting text body small (12 px), on surface variant.
- Hover state layer on surface at the hover opacity (0.08). Focus label and trailing icon: primary. Error: label, supporting text, trailing icon in error. Disabled container on surface at 0.04; disabled input, label, icons and supporting text on surface at 0.38.
- Leading and trailing icons 24 px, on surface variant; trailing icon primary on focus.

**Outlined select:** container shape corner extra small; outline 1 px outline colour; hover outline on surface; focus outline primary, 2 px; disabled outline on surface at 0.12, 1 px; error outline error. The rest is as filled, with no active indicator.

**Filled and outlined autocomplete:** the same text field tokens, with two differences: a caret colour (primary, error in error focus), and a 20 px leading icon in place of 24 px. The trailing icon stays on surface variant on focus (the select turns it primary), and the hover label stays on surface variant. The autocomplete files carry no menu or list item tokens, so they reuse the menu's.

**State layers:** hover 0.08, focus 0.12, pressed 0.12, dragged 0.16. **Type:** label large 14 px on 20 px weight medium; body large 16 px on 24 px; body small 12 px.

### Do, don't and caution in full

Every Do, Don't and Caution caption on the tabs this note reads in full, word for word.

The tabs this note reads in full carry no Do, Don't or Caution captions.

## Where they agree
- A select shows the chosen value in the closed control, and picking from the open list closes it.
- The list is for a fixed set of options where one is chosen; for few options, show them (Apple: buttons and toggles; Material: radio buttons or chips).
- The list is a menu: items, a checkmark on the chosen one, dividers for groups.
- A visible arrow marks that a list is behind the control (Apple: up and down arrows on the pop-up button; Material: a dropdown arrow).
- Label above or beside the control, always visible; keep it short.
- A long list helps people by being predictably ordered, and by filtering or searching.
- Multiple choice is a different control: Apple moves it to a pull-down button, Material to a multi-select menu that stays open.

## Where they differ
- **Opening position.** Apple's page is silent; native macOS puts the current item over the button (from the brief, not the page). Material opens below the field, repositioning when cut off. This system keeps the list below the field, because a list placed over the field hides the label, the value and any help or error text, and the system's own page already says so. This is flagged for the lead: Apple's native behaviour was not followed, though the page does not require it.
- **Indicator.** Apple: up and down arrows (pop-up) or a down arrow (pull-down, combo box). Material: one dropdown arrow, 24 px. This system: the existing pair of filled triangles, which is neither of Dawid's banned chevrons (see below).
- **Container.** Material has filled (rounded top corners, bottom line) and outlined (rounded) variants; Apple gives no look. This system has one outlined look with a cut corner.
- **Height.** Material 56dp; this system 32 px (28 px small), the comfortable row is 40 px and the minimum target 28 px.
- **Label.** Material's label starts in the middle of the field and moves up on focus; Apple places an introductory label before the control; this system keeps a label above the field (or beside, in a toolbar) that never moves.
- **Required.** Material uses an asterisk; this system marks what is optional with "(optional)". The writing page decides.
- **Searching.** Apple's combo box allows custom values and does not add them to the list; Material's autocomplete filters existing options. These are two controls here: a searchable select (pick from the list only) and a combo box (free text allowed).
- **Width.** Apple: list items no wider than the field. Material: menu width 112dp to 280dp, independent of the field. This system: the field is as wide as its longest option, and the list is at least as wide as the field.
- **Short lists.** Apple's pickers page prefers a pull-down button for a short list; Material prefers radio buttons or chips over a menu for few options. This system shows two to five options as radios.

### The select's indicator: chevron or not
Dawid bans chevrons for expand and collapse only. The select's indicator is two small filled triangles, up above down (as this system draws it today). Decision: allowed and kept.
- It is not a chevron: it is a filled triangle pair, not an open V stroke.
- It does not mean expand or collapse: the select does not expand in place; the list is a separate raised surface that appears over other content and closes after a choice. Both sources use the same kind of arrow for the same job.
- It must not rotate or swap to an up arrow when the list is open. A single arrow that flips would behave as an expand and collapse toggle, which is the thing his rule bans.
- It is the same mark that `menu.md` proposes for a text button that opens a menu (a single down triangle) and for a submenu (a right-pointing triangle); the icon set needs one drawn triangle in three directions rather than a CSS background. A chevron-down in the select would break the rule on sight, so do not swap one in.

## Pages read
- Apple Pop-up buttons, https://developer.apple.com/design/human-interface-guidelines/pop-up-buttons (`text/apple/pop-up-buttons.md`): read in full.
- Apple Pickers, .../pickers: read in full.
- Apple Combo boxes, .../combo-boxes: read in full.
- Material Menus overview, specs, guidelines and accessibility (https://m3.material.io/components/menus/<tab>): read in full; the select and dropdown parts are used here, the rest is in `menu.md`.
- Material Text fields overview, specs, guidelines and accessibility (https://m3.material.io/components/text-fields/<tab>): read in full; the specs tab's token tables are drawn by script and not in the text.
- Material token files `filled-select.scss`, `outlined-select.scss`, `filled-autocomplete.scss`, `outlined-autocomplete.scss`, plus `sys-state.scss`, `sys-typescale.scss`, `sys-shape.scss`, `sys-elevation.scss`: read in full.
- System: `design/guide/pages_components.py` (select page, `_sel`, `_opt`, `_sel_list`, `_field`), `tokens-components.css` (`.c-input`, `.c-select`), `components.extra.css` (select classes): read.
- Material has no select page of its own (the exposed dropdown menu is covered by the menus and text fields pages). No tab redirected; none could not be read.

## For this system

| ID | Practice | Verdict | How, or why left | Source | Guide page |
|---|---|---|---|---|---|
| select-01 | Use a select for one value from a flat list of mutually exclusive options or states | adopt | Usage "Use" list | Apple pop-up buttons#Best practices | select |
| select-02 | Use a menu, not a select, for a list of actions, for multiple selection or for a submenu | adopt | Usage "Don't use" list already points to menu; add multiple selection | Apple pop-up buttons#Best practices | select |
| select-03 | Use a select when space is limited and not every option needs to show | adopt | Usage | Apple pop-up buttons#Best practices | select |
| select-04 | Show two to five options as radio buttons or chips; use a select from about six options | adapt | Apple gives no count and Material only says a menu takes less space than radio buttons or chips; the page's number of six comes from the system | Material menus/guidelines#Usage; Apple pickers#Best practices | select |
| select-05 | A short list uses visible radios, a medium-to-long list uses a select, a very large set uses a searchable list or table, not a longer select | adopt | Add a short "how many options" table to Usage | Apple pickers#Best practices | select |
| select-06 | Choose a searchable select only above a stated number of options; the sources give no number, so the page writer states one and the page keeps to it | adapt | Sources say only "long list" (Material filtering) and "very large set" (Apple pickers) | Material menus/guidelines#Filtering; Apple pickers#Best practices | select |
| select-07 | Use a combo box (text field plus list) only when a custom value outside the list is allowed; a custom value is not added to the list | adopt | Add a Combo box variant | Apple combo boxes (intro) | select |
| select-08 | A searchable select filters the options as the person types and still only accepts a listed option | adopt | Add a Searchable variant | Material menus/guidelines#Filtering | select |
| select-09 | Multiple choice is not a select: use a checkbox group, or a menu with checks that stays open | adapt | Pop-up buttons are single choice; Apple moves multiple selection to a pull-down, Material to a multi-select menu | Apple pop-up buttons#Best practices; Material menus/guidelines#Single- and multi-select menus | select |
| select-10 | Show the current value in the field in full; the field is as wide as its longest option | adopt | Existing best practice and spec | Apple pop-up buttons (intro); Apple combo boxes#Best practices | select |
| select-11 | Provide a useful default selection: the option most people need | adopt | Existing best practice | Apple pop-up buttons#Best practices; Apple combo boxes#Best practices | select |
| select-12 | Show a placeholder ("Choose a project", `--text-faint`) only when no option is safe to pre-select | adopt | No default variant exists | Apple pop-up buttons#Best practices | select |
| select-13 | Give people a way to predict the options before opening: a visible label above or beside the field | adopt | Label above (Default) or left (Toolbar); the label never moves and never becomes the placeholder | Apple pop-up buttons#Best practices; Material text-fields/guidelines#Label text | select |
| select-14 | A label is short, always visible, never truncated and never wraps | adopt | Add to best practices | Material text-fields/guidelines#Label text | writing |
| select-15 | Do not use Apple's trailing colon on the label; sentence case, as the writing page says | adapt | Apple combo boxes: title-style and colon | Apple combo boxes#Best practices | writing |
| select-16 | Mark an optional field with "(optional)" in the label, not an asterisk on required ones | adapt | Material uses an asterisk; the page's `_field` helper already has "(optional)" | Material text-fields/guidelines#Required text indicator | writing |
| select-17 | The select has one look: an outlined container, 1 px `--rule-strong` border, `--cut-s` cut corner, no filled or bottom-line variant | adapt | Material filled has rounded top corners and a bottom line only; this system has one container | Material text-fields/guidelines#Containers | shape |
| select-18 | Height 32 px (`--size-control`), small 28 px (`--size-control-sm`); side padding 12 px; no density below 28 px | adapt | Material 56dp, 16dp padding, 48 x 48 targets | Material text-fields/specs#Measurements; Material text-fields/guidelines#Density | interaction |
| select-19 | The field's end padding is 30 px (8 + 14 + 8) for the indicator | adopt | Existing spec row | Material text-fields/specs#Measurements (icon padding) | select |
| select-20 | The indicator is a pair of filled triangles, up and down, 14 px, `--text-muted`, 8 px from the end; it is allowed because it is not a chevron and not an expand or collapse mark | adapt | Both sources show a down arrow or up and down arrows; here the pair of triangles stays | Apple pop-up buttons; Material text-fields/guidelines#Icons & images | icons |
| select-21 | The indicator does not rotate, flip or change when the list opens | adopt | Keeps it from acting as an expand and collapse chevron | Not in the sources: this system's reading of Dawid's rule | icons |
| select-22 | Do not replace the indicator with a chevron | leave | Dawid's rule: no chevrons for expand and collapse (a select's chevron-down would read as expand) | Material text-fields/guidelines#Icons & images | icons |
| select-23 | The whole field is the click target, not just the indicator | adopt | Interaction page owns it; the demo's `.c-select` is a full-width control | Apple pop-up buttons (intro) | interaction |
| select-24 | A click on the field, or Enter, Space or Down arrow on it, opens the list; Up arrow opens it too | adopt | Add Up arrow to the table | Material menus/accessibility#Keyboard navigation | accessibility |
| select-25 | The open list marks the chosen option with a check at the start of its row and weight 500 | adopt | Existing `.x-opt` | Apple menus#Toggled items; Material menus/accessibility#Interaction & style | select |
| select-26 | The chosen option is in view when the list opens, and the keyboard mark starts on it | adopt | Existing behaviour row | Apple pop-up buttons (intro: button shows current selection) | select |
| select-27 | The list opens below the field, left edges aligned, 4 px apart, and above when there is no room | adapt | Apple's page text is silent (native macOS opens over the button); Material opens below. Kept below so the label, value and help text stay visible. The lead should confirm | Material menus/guidelines#Placement | select |
| select-28 | The list is at least as wide as the field, and the field is wide enough for the longest option, so no option is cut off | adapt | Apple: items no wider than the field; Material 112dp to 280dp. Both avoid a cut-off option | Apple combo boxes#Best practices; Material menus/specs#Measurements | select |
| select-29 | List rows are 32 px high (`--size-menu-item`), 8 px side padding, 16 px check column, `--sunken` fill on the marked row | adopt | Existing spec rows | Material select tokens (list item height 48 px); Material menus/specs | select |
| select-30 | The list is a raised surface: `--surface`, 1 px `--rule`, `--cut-m` cut corner, `--depth-raised` | adapt | Material 4 px radius, level 2 | Material select tokens (menu container) | elevation |
| select-31 | A long list scrolls inside itself with a visible scrollbar, never grows past the window, and has no gaps; groups use dividers | adopt | Add max height rule; the sources give no number | Material menus/guidelines#Scrolling | select |
| select-32 | Order options predictably: alphabetical for names, small to large for sizes, newest first for dates | adopt | Existing best practice | Apple pickers#Best practices | select |
| select-33 | Keep option labels short and parallel | adopt | Existing best practice | Apple menus#Labels | writing |
| select-34 | A select with a time-of-day or date value offers a date or time control, not a long list; minute steps divide evenly into 60 | adapt | Apple date picker minutes; no date control exists in the guide yet | Apple pickers#Best practices | select |
| select-35 | Show a picker in context, close to the field, not on another page | adopt | The list opens under the field | Apple pickers#Best practices | select |
| select-36 | An optional last item (Custom…) opens a way to enter a value outside the list; explain it in text under the list if needed | adopt | Add as a variant note; the ellipsis rule is in `menu.md` | Apple pop-up buttons#Best practices | select |
| select-37 | Type-ahead: a letter moves the mark to the next option starting with that letter | adopt | Existing behaviour row | Material menus/accessibility#Keyboard navigation | accessibility |
| select-38 | Up and Down arrows move the mark; Home and End go to the first and last option | adopt | Add Home and End to the table (the sources give only arrows) | Material menus/accessibility#Keyboard navigation | accessibility |
| select-39 | Enter, or a click, chooses the marked option and closes the list; focus returns to the field | adopt | Existing | Apple pop-up buttons (intro); Material menus/accessibility#Focus | select |
| select-40 | Escape, or a click outside, closes the list and keeps the old value; focus returns to the field | adopt | Existing; popover-dialog owns the return | Material menus/accessibility#Focus | popover-dialog |
| select-41 | When a list opens, focus is on the chosen option, or on the first when nothing is chosen | adapt | Material: first item; here the chosen one first, so the mark starts where the value is | Material menus/accessibility#Focus | accessibility |
| select-42 | Dividers cannot take focus | adopt | Listbox separator | Material menus/accessibility#Interactability | accessibility |
| select-43 | An unavailable option stays in the list, dimmed, with its reason if it is not obvious; it can take focus and cannot be chosen | adopt | Add; see `menu.md` | Apple menus#Labels; Material menus/accessibility#Interactability | interaction |
| select-44 | The states are rest, hover, focus, open, error and disabled; the trigger keeps its look when open with a pressed or focus ring | adopt | Existing states; add Open | Material menus/guidelines#Selecting; Material text-fields/specs | interaction |
| select-45 | Focus shows a 2 px `--accent` ring with 2 px offset (the text field's), not the border colour alone | adopt | `.c-input:focus`; accessibility page owns focus | Material text-fields/specs (focus outline 2 px) | accessibility |
| select-46 | Hover darkens the border to `--text-muted`; disabled uses `--sunken`, `--text-faint` and `--rule` | adopt | Same as `.c-input` | Material text-fields/specs#States | interaction |
| select-47 | Error shows the danger border plus an icon, a word and colour message under the field; never colour alone | adopt | `.c-err` with the stop icon | Material text-fields/guidelines#Error icon; Material text-fields/guidelines#Error text | status-label |
| select-48 | Error text replaces the help text in the same space so the layout does not shift | adopt | `_field` helper shows both today; swap them | Material text-fields/guidelines#Error text | text-field |
| select-49 | Error text says how to fix it ("Choose a project to start") | adopt | Existing sample | Material text-fields/guidelines#Error text | writing |
| select-50 | Help text under the field is one line in `--text-muted` 12 px, `--s1` below | adopt | `.c-help` exists; add it to the demo | Material text-fields/guidelines#Supporting text | text-field |
| select-51 | The error message has `role="alert"` and the field `aria-invalid="true"`, with `aria-describedby` to help then error | adopt | Link to text-field | Material text-fields/accessibility#Labeling elements | accessibility |
| select-52 | A native `<select>` with a `<label for>` is the default; a drawn list is `role="listbox"` with `role="option"` and `aria-selected`, with the field exposing `aria-haspopup="listbox"`, `aria-expanded` and `aria-activedescendant` | adopt | Existing Accessibility rows; add the field's attributes | Material text-fields/accessibility#Labeling elements | accessibility |
| select-53 | The label is read before the role, and the chosen value is read with it ("Model for worker 1, sonnet") | adopt | Native select does this | Material text-fields/accessibility#Labeling elements | accessibility |
| select-54 | A toolbar select still has a real label element | adopt | Existing | Material text-fields/guidelines#Adjacent label | accessibility |
| select-55 | The check on the chosen option is paired with a bold weight and the fill, so selection is not colour alone | adopt | `.x-opt` | Material menus/accessibility#Interaction & style | accessibility |
| select-56 | Item and icon in the list are decorative for screen readers; the item's name is its text | adopt | Same as `menu.md` | Material menus/accessibility#Labeling elements | accessibility |
| select-57 | A form with several selects keeps one container style and does not span a large screen; field widths are fixed steps (`x-w0`, `x-w1`) | adapt | Material: no full-width fields on large screens | Material text-fields/guidelines#Adaptive design | layout |
| select-58 | Material's rounded container corners (rounded top corners on filled, rounded on outlined) | leave | Dawid's rule: cut corners | Material text-fields/guidelines#Containers | shape |
| select-59 | A select in a read-only state looks like a regular select, labelled read-only (shown as text, not disabled) | adopt | Add if a read-only case is needed | Material text-fields/guidelines#Read-only fields | text-field |
| select-60 | List opens with a short fade or instantly; no movement; reduced motion shows it instantly | adapt | Menu note: motion page owns the duration | Material menus/guidelines#Motion | motion |
