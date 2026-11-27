---
session_id:
  - 1e090cc2-cff5-4dc8-a6d1-c298005750f3
---

# Trace: Checkbox and radio

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| checkbox-radio-01: Use a checkbox for one option that is on or off | reference/components/checkbox-radio.md | yes | Usage: "Checkbox" and "Checkboxes" bullets |
| checkbox-radio-02: Use a radio group for exactly one option from a set of two to five | reference/components/checkbox-radio.md | yes | Usage: "Radios: exactly one option from two to five" |
| checkbox-radio-03: A single setting that is on or off is a checkbox | reference/components/checkbox-radio.md | yes | Usage: "Radios: a two-way choice one checkbox cannot name"; Variants: Rows (Comfortable, Compact) |
| checkbox-radio-04: More than about five exclusive options go in a select | reference/components/checkbox-radio.md | yes | Usage: "Use something else for" ("One option from six or more: Select") |
| checkbox-radio-05: Do not replace a checkbox with a switch | reference/components/checkbox-radio.md | yes | Usage: "Use something else for" ("A setting that applies the moment it changes: Switch"); Behaviour: closing paragraph |
| checkbox-radio-06: Checkboxes (never switches) for several options chosen from a list | reference/components/checkbox-radio.md | yes | Do and don't: first pair ("Checkboxes let someone give one agent two models"); Usage: "A setting that applies the moment it changes: Switch" |
| checkbox-radio-07: Use a checkbox, not a switch, when settings form a hierarchy | reference/components/checkbox-radio.md | yes | Variants: Select all (indented options) |
| checkbox-radio-08: A parent checkbox: checked checks every child | reference/components/checkbox-radio.md | yes | Behaviour: table row "Click a select-all checkbox" |
| checkbox-radio-09: A parent shows the mixed (dash) state when some but not all children are on | reference/components/checkbox-radio.md | yes | Behaviour: table row "Click a select-all checkbox" (off or mixed turns all on) |
| checkbox-radio-10: Mixed state is for a parent checkbox only | reference/components/checkbox-radio.md | yes | States: intro ("mixed is for a parent checkbox only, never a radio") |
| checkbox-radio-11: Children stay selectable on their own whatever the others or the parent | reference/components/checkbox-radio.md | yes | Variants: Select all ("Each option still turns on and off by itself") |
| checkbox-radio-12: Do not nest radios and never let a radio group select more than one | reference/components/checkbox-radio.md | yes | Best practices: "Keep radios to one level"; Do and don't: last pair; Behaviour: table row "Click the box or its label" |
| checkbox-radio-13: A radio group starts with one option chosen (the one most people need) | reference/components/checkbox-radio.md | yes | Best practices: "Choose the option most people need from the start"; Variants: Radios |
| checkbox-radio-14: A group with no default is allowed only if "nothing chosen" is meaningful | reference/components/checkbox-radio.md | yes | Best practices: "Choose the option most people need from the start" (add an option such as "No reviewer"); Do and don't: last pair |
| checkbox-radio-15: Prefill a checkbox group with the reasonable defaults so people decide | reference/components/checkbox-radio.md | yes | Best practices: "Turn on the usual choices" |
| checkbox-radio-16: Every radio has its own label; a checkbox has a title on its trailing | reference/components/checkbox-radio.md | yes | Anatomy: Label (after its own box) |
| checkbox-radio-17: A checkbox may appear without a title only in an editable checklist or table row | reference/components/checkbox-radio.md | yes | Variants: In a table row (a box with no visible label, named for its row); Accessibility: "Name a box that has no visible label" |
| checkbox-radio-18: The label text stays `--text` in every state | reference/components/checkbox-radio.md | yes | Anatomy: "Label: the option, in --text whether on or off"; Specs: Label row |
| checkbox-radio-19: The box and its label are one click target | reference/components/checkbox-radio.md | yes | Anatomy: Label ("clickable along with the box"); Behaviour: table row "Click the box or its label" |
| checkbox-radio-20: The clickable area is the whole row | reference/components/checkbox-radio.md | yes | Specs: "Row height, one option" row (--size-control-sm, 28 px at least) |
| checkbox-radio-21: Write each label as the thing that happens when it is on | reference/components/checkbox-radio.md | yes | Best practices: "Write each label as the thing that happens when it is on"; Do and don't: second pair |
| checkbox-radio-22: Labels are scannable and kept to one line | reference/components/checkbox-radio.md | yes | Best practices: "Keep each label to one line" |
| checkbox-radio-23: Introduce a group with a group label when its relationship is not clear | reference/components/checkbox-radio.md | yes | Anatomy: Group label; Accessibility: "Wrap a group in a fieldset" |
| checkbox-radio-24: Group label text names the question the options answer | reference/components/checkbox-radio.md | yes | Anatomy: "Group label: the question the options answer" |
| checkbox-radio-25: Stack options in a column; each label next to its own box | reference/components/checkbox-radio.md | yes | Best practices: "Stack options in a column" |
| checkbox-radio-26: Horizontal radios only for two or three short options | reference/components/checkbox-radio.md | yes | Variants: Across ("Two or three options of a word or two may sit in one row") |
| checkbox-radio-27: Place checkboxes and radios in the window body or form | reference/components/checkbox-radio.md | yes | Usage: "Use something else for" ("Toolbars: a toggle Button") |
| checkbox-radio-28: Related option groups sit together in a contained region | reference/components/checkbox-radio.md | yes | Best practices: "Keep related groups together" |
| checkbox-radio-29: A checkbox has three states: off | reference/components/checkbox-radio.md | yes | States: Off, On, Mixed; Specs: "Check and dash" row |
| checkbox-radio-30: A radio has two states: off (empty box) and on | reference/components/checkbox-radio.md | yes | States: Radio off and on |
| checkbox-radio-31: Draw the checkbox as a 16 px square with a 4 px cut at top left and bottom right | reference/components/checkbox-radio.md | yes | Specs: "Box size" and "Box corner" rows (16 px, cut is now 4 px); Anatomy: Box |
| checkbox-radio-32: Draw the radio as a 16 px square with all four corners cut 4 px | reference/components/checkbox-radio.md | yes | Anatomy: "Radio: the same box cut at all four corners"; Specs: "Box corner" and "Radio: ring inside the edge" rows |
| checkbox-radio-33: A circular radio is not used | reference/components/checkbox-radio.md | no, Dawid's rule: no pills or fully rounded shapes | Anatomy: Radio (a square cut at all four corners) |
| checkbox-radio-34: The state layer is not a 40 px circular halo around the box | reference/components/checkbox-radio.md | no, Dawid's rule: no pills or fully rounded shapes | States: intro (hover, focus and disabled come from Interaction states) |
| checkbox-radio-35: On: accent fill and border with a white check | reference/components/checkbox-radio.md | yes | Specs: "On: fill and edge" and "Check and dash" rows |
| checkbox-radio-36: Off: `--surface` fill with a 1 px `--rule-strong` border | reference/components/checkbox-radio.md | yes | Specs: "Box edge" row (1 px --rule-strong) |
| checkbox-radio-37: Hover, focus and pressed come from the interaction page and nothing moves | reference/components/checkbox-radio.md | yes | States: intro ("Hover, focus and disabled come from Interaction states"); Specs: "Hover layer" row |
| checkbox-radio-38: Focus shows the system focus ring | reference/components/checkbox-radio.md | yes | Owned by Interaction states (Focus); linked from States: intro |
| checkbox-radio-39: Disabled: box `--sunken`, border `--rule` | reference/components/checkbox-radio.md | yes | Specs: "Disabled: box, on fill, label" row; States: Disabled |
| checkbox-radio-40: Error: a group in error shows an error under its last option with an icon | reference/components/checkbox-radio.md | yes | States: Group error ("No check is chosen. Choose at least one to run.") |
| checkbox-radio-41: A box in error may also take a `--danger` border | reference/components/checkbox-radio.md | yes | States: Group error ("The boxes take the danger edge"); Specs: "Error: box edge, message" row; Accessibility: "Tie a group's error to the group" |
| checkbox-radio-42: Validate as soon as the value is chosen | reference/components/checkbox-radio.md | yes | States: Group error ("The error goes as soon as one box is on") |
| checkbox-radio-43: Gap between box and label 8 px | reference/components/checkbox-radio.md | yes | Specs: "Box to label" row (--s2, 8 px) |
| checkbox-radio-44: Rows in a group are 28 px high in a single option | reference/components/checkbox-radio.md | yes | Specs: "Row height, one option" row (28 px at least); density rows are on Layout |
| checkbox-radio-45: Do not make a control smaller than the 28 px target in the name of density | reference/components/checkbox-radio.md | yes | Owned by Layout (Density); no link from this page |
| checkbox-radio-46: Group label type is `--type-label` 500 | reference/components/checkbox-radio.md | yes | Specs: "Label" and "Group label" rows (body is now 13 px) |
| checkbox-radio-47: State change takes 100 ms (`--d-state` | reference/components/checkbox-radio.md | yes | Specs: "Turning on" and "Hover layer" rows (now 200 ms and 100 ms) |
| checkbox-radio-48: A checkbox in a form takes effect when the form is saved | reference/components/checkbox-radio.md | yes | Behaviour: closing paragraph ("A form never mixes them with Switches") |
| checkbox-radio-49: Radios in a dialog or page that is saved take effect on save | reference/components/checkbox-radio.md | yes | Behaviour: closing paragraph ("Checkboxes and radios take effect when the form is saved") |
| checkbox-radio-50: Space toggles a focused checkbox; Enter does not | reference/components/checkbox-radio.md | yes | Behaviour: table row "Space on a checkbox" |
| checkbox-radio-51: Tab enters a radio group at the chosen radio | reference/components/checkbox-radio.md | yes | Behaviour: table row "Tab or Shift+Tab into a radio group" |
| checkbox-radio-52: Arrow keys move focus within a radio group and choose the radio | reference/components/checkbox-radio.md | yes | Behaviour: table rows "Down or Right arrow in a radio group" and "Up or Left arrow in a radio group" (wrap at both ends) |
| checkbox-radio-53: Space on a radio chooses it; on an already chosen radio it does nothing | reference/components/checkbox-radio.md | yes | Behaviour: table row "Space on a radio" |
| checkbox-radio-54: Use native `<input type="checkbox">` and `type="radio"` inside a `<label>` | reference/components/checkbox-radio.md | yes | Accessibility: "Use the native inputs" |
| checkbox-radio-55: A radio group is a `<fieldset>` with a `<legend>` | reference/components/checkbox-radio.md | yes | Accessibility: "Wrap a group in a fieldset" |
| checkbox-radio-56: Mixed is set in code (`indeterminate = true`) and read as mixed | reference/components/checkbox-radio.md | yes | Accessibility: "Set mixed in code" |
| checkbox-radio-57: A checkbox without a visible label | reference/components/checkbox-radio.md | yes | Accessibility: "Name a box that has no visible label" |
| checkbox-radio-58: State is never shown by colour alone | reference/components/checkbox-radio.md | yes | States: Off, On, Mixed and Radio off and on (tick, dash and dot); Specs: "Check and dash" row |

## Older desktop guides

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| 1987-windows-and-dialogs-57: Check boxes for independent on or off options | reference/apple-desktop/1987-windows-and-dialogs.md | yes | Usage: "Checkbox: one option that is on or off" and "Checkboxes: any number of options from a list" |
| 1987-windows-and-dialogs-58: Radio buttons: exactly one on in a group | reference/apple-desktop/1987-windows-and-dialogs.md | yes | Behaviour: table row "Click the box or its label" |
| 1992-controls-42: Radio buttons: one on at a time; clicking one turns the other off | reference/apple-desktop/1992-controls.md | yes | Behaviour: table row "Click the box or its label" |
| 1992-controls-43: The active radio shows a dot in a circle | reference/apple-desktop/1992-controls.md | no, Dawid's rule: no pills or fully rounded shapes; the radio is an octagon (checkbox-radio-32) |  |
| 1992-controls-44: Radio buttons never start an action | reference/apple-desktop/1992-controls.md | yes | Usage: "Use something else for" ("Running an action: Button") |
| 1992-controls-46: A radio group has a group label naming the choice | reference/apple-desktop/1992-controls.md | yes | Anatomy: Group label; Accessibility: "Wrap a group in a fieldset" |
| 1992-controls-47: For a range of incremental options label only the two ends | reference/apple-desktop/1992-controls.md | yes | Anatomy: Label ("the option"); every radio has its own label |
| 1992-controls-48: A radio set's choices are fixed, never dynamic | reference/apple-desktop/1992-controls.md | yes | Best practices: "Keep the options fixed" |
| 1992-controls-52: A checkbox is a square showing an x when on | reference/apple-desktop/1992-controls.md | yes | Anatomy: Checkbox ("a 16 px box cut at 4 px"); Specs: "Check and dash" row |
| 1992-controls-53: Checkboxes are independent; any number can be on | reference/apple-desktop/1992-controls.md | yes | Variants: Checkboxes ("Any number of options, including none") |
| 1992-controls-56: If no checkbox label implies its opposite, use two radios | reference/apple-desktop/1992-controls.md | yes | Usage: "Radios: a two-way choice one checkbox cannot name"; Variants: Rows |
| 1992-controls-57: Don't use a checkbox only to save space when it is ambiguous | reference/apple-desktop/1992-controls.md | yes | Usage: "Radios: a two-way choice one checkbox cannot name"; Variants: Rows |
| 1992-controls-58: Make the usual state the unchecked one so the unusual choice is deliberate | reference/apple-desktop/1992-controls.md | no, superseded by the current HIG; components/checkbox-radio.md; the usual choices start on (Best practices: "Turn on the usual choices"), so people change only what differs |  |
| 1992-dialog-boxes-23: Update checkboxes and radio buttons immediately and show the result | reference/apple-desktop/1992-dialog-boxes.md | no, superseded by the current HIG; components/checkbox-radio.md; checkboxes and radios take effect when the form is saved, not at once |  |
| 1992-language-11: A checked checkbox shows an x; an unchecked one is empty | reference/apple-desktop/1992-language.md | no, superseded by the current HIG; components/checkbox-radio.md; a checkmark glyph. |  |
| 1992-principles-38: Don't change the meaning of standard items | reference/apple-desktop/1992-principles.md | yes | Do and don't: first pair; Usage: Checkboxes and Radios |
| 1992-47: Checkbox: on or off, clicking it or its label reverses it | reference/apple-desktop/1992.md | yes | Anatomy: Label ("clickable along with the box"); Behaviour: table row "Click the box or its label" |
| 1992-48: Radio button: one on at a time in its group | reference/apple-desktop/1992.md | yes | Usage: "Radios: exactly one option from two to five" |
| 2009-controls-73: Radio buttons for a set of mutually exclusive related choices | reference/apple-desktop/2009-controls.md | yes | Usage: "Radios: exactly one option from two to five" |
| 2009-controls-74: For several at once use checkboxes | reference/apple-desktop/2009-controls.md | yes | Usage: "Checkbox: one option that is on or off"; Radios for exactly one option |
| 2009-controls-78: A radio set is never dynamic: contents and labels do not change with | reference/apple-desktop/2009-controls.md | yes | Best practices: "Keep the options fixed" |
| 2009-controls-81: Stack radio buttons vertically to stress exclusivity | reference/apple-desktop/2009-controls.md | yes | Best practices: "Stack options in a column"; Variants: Across (width of the longest label) |
| 2009-controls-84: A checkbox is one on-off state | reference/apple-desktop/2009-controls.md | yes | Variants: Select all (indented options are a dependency) |
| 2009-controls-89: Show a dash in a checkbox whose selection mixes states | reference/apple-desktop/2009-controls.md | yes | States: Mixed ("mixed is for a parent checkbox only"); Specs: "Check and dash" row |
| 2009-design-fundamentals-92: Checkboxes for multiple choices, never mutually exclusive ones | reference/apple-desktop/2009-design-fundamentals.md | yes | Do and don't: first pair |
| 2009-layout-14: Spacing between members of a set | reference/apple-desktop/2009-layout.md | yes | Specs: "Row height, one option" and "Box to label" rows; the space between groups is on Spacing |
| 2009-27: A checkbox is an option that is on or off | reference/apple-desktop/2009.md | yes | Usage: Checkbox and Radios |
| 2014-controls-and-views-18: Radio buttons for mutually exclusive related choices | reference/apple-desktop/2014-controls-and-views.md | yes | Usage: "Radios: exactly one option from two to five" |
| 2014-controls-and-views-19: Checkboxes when more than one can be chosen | reference/apple-desktop/2014-controls-and-views.md | yes | Usage: "Checkbox: one option that is on or off"; Do and don't: first pair |
| 2014-controls-and-views-21: Don't use a radio button to start an action | reference/apple-desktop/2014-controls-and-views.md | yes | Usage: "Use something else for" ("Running an action: Button") |
| 2014-controls-and-views-24: Checkbox for two opposite states | reference/apple-desktop/2014-controls-and-views.md | yes | Usage: "Checkbox: one option that is on or off" |
| 2014-controls-and-views-28: A dash in a checkbox shows a mixed state | reference/apple-desktop/2014-controls-and-views.md | yes | States: Mixed ("mixed is for a parent checkbox only"); Specs: "Check and dash" row |
| 2014-controls-and-views-29: Arrange checkboxes in a column | reference/apple-desktop/2014-controls-and-views.md | yes | Best practices: "Stack options in a column" |
| g30-06-31: A check box shows a setting and starts no action | reference/desktop-guides/gnome-3-0-controls.md | yes | Usage: "saved with the form"; Behaviour: closing paragraph ("take effect when the form is saved") |
| g30-06-32: A check box click must not change other controls' values | reference/desktop-guides/gnome-3-0-controls.md | no, superseded by the current HIG; components/checkbox-radio.md; a select-all checkbox turns the options under it on and off (Variants: Select all) |  |
| g30-06-36: Show a mixed state for a partly-set multiple selection | reference/desktop-guides/gnome-3-0-controls.md | yes | Behaviour: table row "Click a select-all checkbox" (off or mixed turns all on); States: Mixed |
| g30-06-39: No more than about eight check boxes per group heading | reference/desktop-guides/gnome-3-0-controls.md | yes | Usage: "More than ten options to tick: a list with a filter" |
| g30-06-41: Radio buttons only in groups of two or more | reference/desktop-guides/gnome-3-0-controls.md | yes | Usage: "Radios: exactly one option from two to five"; Variants: Radios ("One is chosen from the start") |
| g30-06-42: A radio button starts no action and changes no other control's value | reference/desktop-guides/gnome-3-0-controls.md | yes | Usage: "Running an action: Button"; Behaviour: closing paragraph |
| g30-06-44: Radio labels are sentence case with an access key | reference/desktop-guides/gnome-3-0-controls.md | yes | Owned by Writing (Sentence case); no link from this page |
| g30-06-46: Label a radio group with a heading | reference/desktop-guides/gnome-3-0-controls.md | yes | Anatomy: Group label; Usage: six or more options go in a Select |
| gnc-04-50: Mixed state for a property set on some selected items | reference/desktop-guides/gnome-current-patterns-controls.md | yes | Behaviour: table row "Click a select-all checkbox"; States: Mixed |
| gnc-04-52: One radio is always selected, except mixed state for multi-item | reference/desktop-guides/gnome-current-patterns-controls.md | yes | Variants: Radios ("One is chosen from the start") |
| jlf-04-45: Align the leading edge of checkboxes with other components | reference/desktop-guides/java-2001-ch04-visual-design.md | yes | Specs: "Row height, one option" row (28 px at least); Anatomy: boxes on one start edge |
| jlf-04-46: Radio button is 12 px high; radio buttons 5 px apart | reference/desktop-guides/java-2001-ch04-visual-design.md | yes | Specs: "Box size" and "Row height, one option" rows (16 px box, 28 px row) |
| jlf-10-20: Checkbox: independent on-off setting | reference/desktop-guides/java-2001-ch10-basic-controls.md | yes | Variants: Checkboxes; States: Disabled |
| jlf-10-21: Checkbox and radio text to the right of the graphic | reference/desktop-guides/java-2001-ch10-basic-controls.md | yes | Anatomy: Label (after the box) |
| jlf-10-22: Radio button: exclusive choice | reference/desktop-guides/java-2001-ch10-basic-controls.md | yes | Usage: Radios; States: Radio off and on; Disabled |
| nx93-07-87: Option groups are one-of-many, unrestricted | reference/desktop-guides/nextstep-1993-ch07-controls.md | yes | Usage: Checkbox, Checkboxes and Radios; Variants: Checkboxes, Radios |
| nx93-07-91: An unrestricted group uses switches | reference/desktop-guides/nextstep-1993-ch07-controls.md | yes | Variants: Checkboxes ("Any number of options, including none") |
| nx93-07-94: Frequent use favours radio buttons because they are easier to operate | reference/desktop-guides/nextstep-1993-ch07-controls.md | yes | Usage: "Use something else for" ("Two to five options that should stay in view: radios" on Select) |
| w95-07-90: An option button is one choice in a group of two or more mutually exclusive | reference/desktop-guides/windows-1995-ch07-menus-controls-toolbars.md | yes | Usage: "Radios: exactly one option from two to five" |
| w95-07-91: An option button is a small circle with a dot when set, empty when not | reference/desktop-guides/windows-1995-ch07-menus-controls-toolbars.md | yes | Anatomy: Radio (a square cut at all four corners, the dot is a 3 px ring); Specs: "Radio: ring inside the edge" row |
| w95-07-92: Option buttons start no action other than setting a value | reference/desktop-guides/windows-1995-ch07-menus-controls-toolbars.md | yes | Usage: "Use something else for" ("Running an action: Button") |
| w95-07-93: For mixed values in a selection | reference/desktop-guides/windows-1995-ch07-menus-controls-toolbars.md | no, superseded by the current HIG; components/checkbox-radio.md; mixed is for a parent checkbox only, never a radio (States) |  |
| w95-07-98: An option button acts on release over the circle or label | reference/desktop-guides/windows-1995-ch07-menus-controls-toolbars.md | yes | Behaviour: table row "Click the box or its label" |
| w95-07-100: A check box is for independent on or off choices with clearly opposite states | reference/desktop-guides/windows-1995-ch07-menus-controls-toolbars.md | yes | Usage: "Checkbox: one option that is on or off"; "Radios: a two-way choice one checkbox cannot name" |
| w95-07-102: A check box has a one-line text label | reference/desktop-guides/windows-1995-ch07-menus-controls-toolbars.md | yes | Best practices: "Keep each label to one line" |
| w95-07-105: A check box toggles on release over the box or label | reference/desktop-guides/windows-1995-ch07-menus-controls-toolbars.md | yes | Behaviour: table row "Click the box or its label"; States: intro (pressed from Interaction states) |
| w95-07-107: Show a mixed-value check box when a selection has differing values | reference/desktop-guides/windows-1995-ch07-menus-controls-toolbars.md | yes | Behaviour: table row "Click a select-all checkbox" (off or mixed turns all on); States: Mixed |
| w95-13-34: Show the set state of an option with a distinct indicator on the up transition | reference/desktop-guides/windows-1995-ch13-visual-design.md | yes | States: Off, On, Mixed and Radio off and on (tick, dash, dot) |
| w99-08-93: An option button is one choice in a set of two or more mutually exclusive | reference/desktop-guides/windows-1999-ch08-menus-controls-toolbars.md | yes | Usage: "Radios: exactly one option from two to five" |
| w99-08-95: A set option shows a dot in the circle; the others are empty | reference/desktop-guides/windows-1999-ch08-menus-controls-toolbars.md | yes | States: Radio off and on |
| w99-08-96: Use an option button only to set an option | reference/desktop-guides/windows-1999-ch08-menus-controls-toolbars.md | yes | Usage: "Use something else for" ("Running an action: Button") |
| w99-08-97: For a mixed property, show every option button of the group without a dot | reference/desktop-guides/windows-1999-ch08-menus-controls-toolbars.md | no, superseded by the current HIG; components/checkbox-radio.md; mixed is for a parent checkbox only, never a radio (States) |  |
| w99-08-98: An option button is chosen by a click on the circle or the label | reference/desktop-guides/windows-1999-ch08-menus-controls-toolbars.md | yes | Behaviour: table row "Click the box or its label" |
| w99-08-107: A check box is an independent choice whose two states are clear opposites | reference/desktop-guides/windows-1999-ch08-menus-controls-toolbars.md | yes | Usage: Checkbox; "Radios: a two-way choice one checkbox cannot name" |
| w99-08-108: A check box has three states: checked, cleared, mixed | reference/desktop-guides/windows-1999-ch08-menus-controls-toolbars.md | yes | States: Off, On, Mixed |
| w99-08-109: A check box is a square with a label | reference/desktop-guides/windows-1999-ch08-menus-controls-toolbars.md | yes | Anatomy: Checkbox and Label; Specs: "Check and dash" row |
| w99-08-111: A click on the box or label toggles it | reference/desktop-guides/windows-1999-ch08-menus-controls-toolbars.md | yes | Behaviour: table row "Click the box or its label"; States: intro (pressed from Interaction states) |
| w99-08-113: A mixed check box cycles on click | reference/desktop-guides/windows-1999-ch08-menus-controls-toolbars.md | yes | Behaviour: table row "Click a select-all checkbox" |
| w99-08-117: Use a single line per check box label | reference/desktop-guides/windows-1999-ch08-menus-controls-toolbars.md | yes | Best practices: "Keep each label to one line" |
| w99-14-50: Check boxes and option buttons draw the field background in face colour when | reference/desktop-guides/windows-1999-ch14-visual-design.md | yes | States: intro ("Hover, focus and disabled come from Interaction states"); Specs: "Hover layer" row |
| w99-14-54: Check boxes show a check mark; option buttons show a dot | reference/desktop-guides/windows-1999-ch14-visual-design.md | yes | Specs: "Check and dash" and "Radio: ring inside the edge" rows |
| w99-14-58: Mixed check box: check mark in shadow colour on a checkerboard | reference/desktop-guides/windows-1999-ch14-visual-design.md | yes | States: Mixed; Specs: "Check and dash" row (a dash, not a checkerboard) |
| w99-14-60: Mixed check box or button: click sets the value | reference/desktop-guides/windows-1999-ch14-visual-design.md | yes | Behaviour: table row "Click a select-all checkbox" |
| w99-14-63: A set but unavailable check box or option button shows its mark in the shadow | reference/desktop-guides/windows-1999-ch14-visual-design.md | yes | Specs: "Disabled: box, on fill, label" row; States: Disabled |
| w99-14-143: Check boxes and option buttons 10 DLUs high, as wide as needed | reference/desktop-guides/windows-1999-ch14-visual-design.md | yes | Specs: "Row height, one option" row (--size-control-sm) |
| w99-15-96: Option button labels may wrap: leave vertical space | reference/desktop-guides/windows-1999-ch15-special-design-considerations.md | no, superseded by the current HIG; components/checkbox-radio.md; labels stay on one line, with explanation in help text under the group |  |
