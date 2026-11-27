---
session_id:
  - 1e090cc2-cff5-4dc8-a6d1-c298005750f3
---

# Trace: Button

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| button-01: A button starts an action; going to another page is a link | reference/components/button.md | yes | Usage: "Use something else for" (Link) |
| button-02: Style, content and role stated for each variant | reference/components/button.md | yes | Variants: role table (Variant, Role, Key) |
| button-03: Every button has a press state | reference/components/button.md | yes | Owned by interaction; linked from States ("A button takes rest, hover, focus, pressed"); Pressed specimen |
| button-04: Mark the most likely action with the primary style | reference/components/button.md | yes | Variants: Primary |
| button-05: One primary button per area | reference/components/button.md | yes | Best practices: "Use one primary button per area" |
| button-06: Preference by style, not size; one height per row | reference/components/button.md | yes | Best practices: "Show which button matters by its variant"; Sizes: "Buttons side by side share one height" |
| button-07: Label colour not close to the surface | reference/components/button.md | yes | Specs: Primary row (--on-accent), Secondary row and Quiet row (--text) |
| button-08: A button says what it does by label, icon or both | reference/components/button.md | yes | Anatomy: Icon and Label; Best practices: link to Writing, Actions; the context supplies the target where it is already clear |
| button-09: Familiar icon for a familiar action | reference/components/button.md | yes | Variants: Icon buttons (add, close, more, filter, help); Owned by icons; linked from the Built from line |
| button-10: Short verb-first text label | reference/components/button.md | yes | Owned by writing; linked from Best practices: "Take the label's words from Writing" (Actions section) |
| button-11: Labels in sentence case | reference/components/button.md | yes | Owned by writing; linked from Best practices: "Take the label's words from Writing"; every label on the page is in sentence case |
| button-12: One to three words on one line, never wrapped or cut | reference/components/button.md | yes | Best practices: "Keep the label on one line"; the word count is set by Writing, linked from "Take the label's words from Writing" |
| button-13: Width fits the label | reference/components/button.md | yes | Best practices: "Fit the button to its label" |
| button-14: Icon and label grouped, icon first | reference/components/button.md | yes | Anatomy: Icon, "before the label"; Specs: Icon to label |
| button-15: At most one icon per button | reference/components/button.md | yes | Do and don't: "One icon, before the label" and its Don't |
| button-16: Four roles: normal, primary, cancel, destructive | reference/components/button.md | yes | Variants: role table (Primary, Secondary, Quiet, Danger); the danger button is a danger edge and label on the surface |
| button-17: Primary is the default and answers Return | reference/components/button.md | yes | Variants: role table, Primary "Return, in a form or a dialog"; Behaviour: "Return in a form or a dialog" |
| button-18: Never give primary or Return to a destructive button | reference/components/button.md | yes | Best practices: "Keep Return on the safe choice"; Do and don't: Delete beside Cancel |
| button-19: In a dialog the primary button closes the view on Return | reference/components/button.md | yes | Owned by popover-dialog; linked from Variants: role table, Quiet row; Behaviour: "Return in a form or a dialog" |
| button-20: Cancel answers Escape and closes without acting | reference/components/button.md | yes | Variants: role table, Quiet row ("Cancel answers Escape in a dialog"), linked to Popover and dialog |
| button-21: Space and Enter press a focused button; Tab reaches it | reference/components/button.md | yes | Accessibility: "Make a button a <button> element"; Behaviour: first row |
| button-22: A button is a button element | reference/components/button.md | yes | Accessibility: "Make a button a <button> element" |
| button-23: Primary last in a row | reference/components/button.md | yes | Best practices: "Put the primary button last" |
| button-24: Same order at every window size | reference/components/button.md | yes | Owned by accessibility (reading order is the order of the page's code); no link from this page |
| button-25: Trailing ellipsis when a button opens more input | reference/components/button.md | yes | Owned by writing (Ellipsis section); linked from Best practices: "Take the label's words from Writing" |
| button-26: Ellipsis only for more input; a loading label has none | reference/components/button.md | yes | Owned by writing (Ellipsis section: "Starting session"); linked from Best practices: "Take the label's words from Writing" |
| button-27: No two-line buttons | reference/components/button.md | yes | Best practices: "Keep the label on one line" (content too long belongs in a card or a row) |
| button-28: Spring loading | reference/components/button.md | no | outside the desktop-only scope: needs a force click a web page cannot read |
| button-29: No elevated style; buttons stay flat | reference/components/button.md | yes | Specs: Elevation row (flat at rest and on hover); Variants: four variants, no elevated one |
| button-30: Material styles map onto the system variants | reference/components/button.md | yes | Variants: Secondary covers outlined and tonal; no further style |
| button-31: Secondary and quiet on plain surfaces, not on busy backgrounds | reference/components/button.md | yes | Best practices: "Give a button over a picture a fill" |
| button-32: Take care with a secondary button beside chips, tags or large text | reference/components/button.md | yes | Best practices: "Keep secondary buttons away from tokens" |
| button-33: A quiet button has no container at rest | reference/components/button.md | yes | Variants: Quiet ("With no edge at rest, it sits among other buttons or in a toolbar"); Specs: Quiet row |
| button-34: Never underline a quiet button; use a link to navigate | reference/components/button.md | yes | Owned by link; linked from Usage ("Going to another page") |
| button-35: Not colour alone for button or state | reference/components/button.md | yes | Owned by colour; no link from this page; Variants: Toggle buttons (on is fill, edge and emphasised weight, not colour alone) |
| button-36: Loading indicator on the button | reference/components/button.md | yes | States: "Loading is its own: the label stays, the icon hides, a bar runs along the bottom edge" |
| button-37: A loading button announces itself and ignores presses | reference/components/button.md | yes | Accessibility: "Announce the wait and its end"; Behaviour: "A press while it is loading" |
| button-38: Disabled look: reduced label and fill, no hover | reference/components/button.md | yes | Specs: Disabled row; States: Disabled specimen |
| button-39: Hover, focus and pressed layers of 8% and 10% | reference/components/button.md | yes | Specs: Hover and pressed layers (--state-hover, --state-pressed; pressed is now 16%); Owned by interaction; linked from States |
| button-40: Visible focus ring on every button | reference/components/button.md | yes | States: Focus specimen; focus comes from Interaction states, linked from States |
| button-41: Buttons do not move or resize on a state change | reference/components/button.md | yes | Owned by motion ("State changes alter colour only"); Specs: State change row; no link from this page |
| button-42: No overlapping animation on rapid clicks | reference/components/button.md | yes | Owned by motion; Specs: State change (100 ms, effects curve); no link from this page |
| button-43: Container or label has 3:1 contrast | reference/components/button.md | yes | Specs: Secondary row (--rule-strong edge, now 3:1); Owned by colour and accessibility |
| button-44: Label text keeps 4.5:1 or 3:1 | reference/components/button.md | yes | Specs: Primary row (--on-accent on --accent); Owned by colour (contrast pairs); no link from this page |
| button-45: Minimum target 28 px | reference/components/button.md | yes | Specs: Height row (28 px small); Icon button row (28 px square); Owned by interaction |
| button-46: Clear space of 12 and 24 px round a button | reference/components/button.md | yes | Specs: "Space to other content: with an edge, quiet" (12 and 24 px); Between buttons in a row (8 px) |
| button-47: The whole button shape is clickable | reference/components/button.md | yes | Owned by interaction; linked from States |
| button-48: Three heights, 28, 32 and 40 px | reference/components/button.md | yes | Sizes: Small, Default, Large; Specs: Height row |
| button-49: Side padding 12, 16, 24 px; icon 16; icon gap 8 | reference/components/button.md | yes | Specs: Side padding row, Icon size row, Icon to label row |
| button-50: Label type: body size, weight 500, no tracking | reference/components/button.md | yes | Specs: Label rows (--type-caption, --type-body, --type-reading; weights 500 and 600) |
| button-51: Corners cut top left and bottom right, no round buttons | reference/components/button.md | yes | Specs: Corner row (cut is now 4 px); Anatomy: Container "Cut at 4 px" |
| button-52: No fully rounded buttons | reference/components/button.md | no | Dawid's rule: no pills or fully rounded shapes |
| button-53: Circular and capsule buttons (visionOS, watchOS) | reference/components/button.md | no | Dawid's rule: no pills or fully rounded shapes |
| button-54: visionOS and watchOS button rules | reference/components/button.md | no | outside the desktop-only scope; visionOS and watchOS |
| button-55: Outline of a bordered button is 1 px | reference/components/button.md | yes | Specs: Connected group, shared edge (--line, 1 px); Secondary row (--rule-strong edge); Owned by shape |
| button-56: No shadow on buttons at rest or on hover | reference/components/button.md | yes | Specs: Elevation row (--depth-flat, flat at rest and on hover) |
| button-57: Dark colour schemes for buttons | reference/components/button.md | yes | The system is dark: every variant is drawn on the dark surface; Colour, Text and its background: "The label of a primary button" |
| button-58: Android text size 200% | reference/components/button.md | no | outside the desktop-only scope; an Android system text-size setting |
| button-59: Accessible name equals the visible label | reference/components/button.md | yes | Accessibility: "Use the visible label as the name" |
| button-60: Icon-only button has a name with action and object | reference/components/button.md | yes | Accessibility: "Give an icon-only button an aria-label" |
| button-61: Icon-only buttons show a tooltip with the action | reference/components/button.md | yes | Owned by tooltip; linked from Variants: Icon buttons ("a Tooltip with the same words") |
| button-62: Tooltip text rules | reference/components/button.md | yes | Owned by tooltip; linked from Variants: Icon buttons |
| button-63: Tooltip text may follow the control state | reference/components/button.md | yes | Owned by tooltip; linked from Variants: Icon buttons |
| button-64: Icon button styles by emphasis | reference/components/button.md | yes | Variants: Icon buttons (Quiet, Secondary, Primary; no tonal) |
| button-65: Icon buttons 32 px square, 28 px small, icon 16 px | reference/components/button.md | yes | Specs: Icon button row, Icon size row; Sizes: "An icon button is as wide as it is high" |
| button-66: No narrow or wide icon button variants | reference/components/button.md | no | outside the desktop-only scope; Material's narrow and wide widths are for phone touch targets |
| button-67: Only a few icon buttons together; group many in a toolbar | reference/components/button.md | yes | Best practices: "Gather many icon buttons into a toolbar" |
| button-68: Equal icon buttons share one size | reference/components/button.md | yes | Best practices: "Show which button matters by its variant"; Sizes: "Buttons side by side share one height" |
| button-69: Default icon buttons use filled icons | reference/components/button.md | yes | Owned by icons (line drawings, no fill); linked from the Built from line; Variants: Icon buttons show the line icons |
| button-70: A toggle is for a binary selection | reference/components/button.md | yes | Variants: Toggle buttons ("turns one option of a view on or off") |
| button-71: A toggle shows selection with fill and a second property; aria-pressed | reference/components/button.md | yes | Variants: Toggle buttons (On: accent fill and label, doubled accent edge); Accessibility: "Set aria-pressed on a toggle" |
| button-72: Toggle buttons do not use the quiet style | reference/components/button.md | yes | Variants: Toggle buttons ("A toggle is never quiet") |
| button-73: A toggle keeps the same label in both states | reference/components/button.md | yes | Do and don't: Wrap lines pair; Variants: Toggle buttons; Owned by writing |
| button-74: Selected toggle colour and unselected surface | reference/components/button.md | yes | Specs: Toggle on row (--accent-subtle, --line-2, --accent, --accent-strong); Variants: Toggle buttons, Off is a secondary button |
| button-75: Button group: one size and shape, 8 px apart, one line | reference/components/button.md | yes | Variants: Groups, Row ("one size and one variant, on one line"); Specs: Between buttons in a row |
| button-76: Mix sizes in a group only for a hero moment | reference/components/button.md | yes | Variants: Groups, Row ("one size and one variant"); sizes are never mixed |
| button-77: A connected group for toggles that can be selected | reference/components/button.md | yes | Variants: Groups, Connected ("also called a segmented control"; the segmented-control rules follow the Groups text) |
| button-78: Connected group inner padding | reference/components/button.md | yes | Specs: Connected group, shared edge (--line, 1 px); no gap |
| button-79: No text or standard icon buttons in a group | reference/components/button.md | yes | Variants: Groups ("Quiet buttons stay out of groups") |
| button-80: A group is not focusable; Tab lands on the first button, arrows move | reference/components/button.md | yes | Accessibility: "Make a connected group one stop in the tab order" |
| button-81: A group collapses extra buttons into an overflow menu | reference/components/button.md | yes | Variants: Groups ("the last buttons move into a Menu behind a More button") |
| button-82: Group buttons do not change width or shape when pressed | reference/components/button.md | yes | Owned by motion ("State changes alter colour only"); Specs: State change row; no link from this page |
| button-83: Split button: main action plus menu button | reference/components/button.md | yes | Variants: Split button |
| button-84: Split button leading label of one or two words | reference/components/button.md | yes | Best practices: "Keep the label on one line"; wording from Writing, linked from "Take the label's words from Writing"; Split button specimen "Start session" |
| button-85: Trailing menu mark does not rotate or act as a chevron | reference/components/button.md | yes | Variants: Split button, Open ("its down-pointing triangle never turns") |
| button-86: No chevron for expand and collapse | reference/components/button.md | no | Dawid's rule: no chevrons for expand and collapse |
| button-87: Split parts one height, 2 px seam, outer corners cut | reference/components/button.md | yes | Specs: Split button, between its parts (--line-2, 2 px); Corner row ("cuts only its outer corners") |
| button-88: Trailing button name says more options; expanded state | reference/components/button.md | yes | Accessibility: "Build a split button from two buttons" (aria-expanded and a name) |
| button-89: Focus on the leading button first, then the trailing | reference/components/button.md | yes | Accessibility: "Build a split button from two buttons" ("Tab reaches the main part, then the menu part") |
| button-90: Menu opens 4 px from the split button, aligned to the trailing button | reference/components/button.md | yes | Owned by menu; linked from Behaviour ("Click the right part of a split button") |
| button-91: A menu button has aria-haspopup and aria-expanded and leads to the menu page | reference/components/button.md | yes | Owned by menu; linked from Behaviour and Variants: Groups; Accessibility: "A split button is two buttons" |
| button-92: Square add and remove buttons sit next to the view they change | reference/components/button.md | yes | Best practices: "Put add and remove buttons next to what they change" |
| button-93: Square, help and image buttons go in a view, not the window frame | reference/components/button.md | yes | Owned by app-shell; Best practices: "never in the top bar" for add and remove; no link from this page |
| button-94: Help button is a quiet icon button, at most one per window | reference/components/button.md | yes | Variants: Help and image buttons, Help ("A quiet icon button with the help icon, at most one per window") |
| button-95: A help button's outline is not a circle | reference/components/button.md | no | Dawid's rule: no pills or fully rounded shapes |
| button-96: A help button opens help for the current context | reference/components/button.md | yes | Variants: Help and image buttons, Help ("opens help for what is on screen") |
| button-97: Help button in the corner opposite the dismissal buttons | reference/components/button.md | yes | Variants: Help and image buttons, Help (corner opposite the buttons that close the view) |
| button-98: No text introduces a help or square button | reference/components/button.md | yes | Variants: Help and image buttons, Help ("No text introduces it") |
| button-99: Image button has padding round the image | reference/components/button.md | yes | Variants: Help and image buttons, Image; Specs: Image button row (12 px, --s3) |
| button-100: Image button has no border at rest; label below | reference/components/button.md | yes | Variants: Help and image buttons, Image ("no edge at rest, and its label below") |
| button-101: A button in a tip or help text leads to a setting | reference/components/button.md | yes | Usage: "Inside a tip or a message, opening the setting it names" |
| button-102: A tip button may lead to the setting or setup flow | reference/components/button.md | yes | Usage: "Inside a tip or a message, opening the setting it names" |
| button-103: Preference by variant, never by size | reference/components/button.md | yes | Do and don't: "The variant marks the main action, and both buttons share one height" |
| button-104: No default density on icon buttons | reference/components/button.md | yes | Owned by layout (Density); icon buttons stay 28 px or 32 px; Specs: Icon button row; no link from this page |
| button-105: Group icon buttons for dense toolbars in one style | reference/components/button.md | yes | Best practices: "Gather many icon buttons into a toolbar" (all of one variant); Variants: Icon buttons, Quiet |

## Older desktop guides

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| 1987-input-and-editing-19: Pressing a repeat control equals repeated clicks | reference/apple-desktop/1987-input-and-editing.md | no | superseded by the current HIG; components/button.md; the current notes give no stepper or repeating button |
| 1987-menus-72: Each style toggles on and off alone; no need to clear all and start over | reference/apple-desktop/1987-menus.md | yes | Variants: Toggle buttons |
| 1987-windows-and-dialogs-55: The default button (Return) is doubly outlined | reference/apple-desktop/1987-windows-and-dialogs.md | yes | Variants: role table, Primary ("the default"); Specs: Primary row |
| 1987-windows-and-dialogs-56: A continuous-action button repeats while pressed | reference/apple-desktop/1987-windows-and-dialogs.md | no | superseded by the current HIG; components/button.md; the current notes give no stepper or repeating button |
| 1992-appendices-79: Return and Enter press the default button, usually the safest or most likely | reference/apple-desktop/1992-appendices.md | yes | Best practices: "Keep Return on the safe choice"; Variants: role table |
| 1992-appendices-80: Outline the default button with a three-pixel black border separated by one | reference/apple-desktop/1992-appendices.md | no | superseded by the current HIG; components/button.md; the primary fill marks the default |
| 1992-appendices-83: Buttons are 20 pixels high with at least 8 pixels each side of the text | reference/apple-desktop/1992-appendices.md | yes | Sizes: Small, Default, Large; Specs: Height and Side padding rows |
| 1992-controls-04: A button is a rounded rectangle | reference/apple-desktop/1992-controls.md | no | Dawid's rule: cut corners |
| 1992-controls-05: Clicking a button performs the action its name describes, usually instantly | reference/apple-desktop/1992-controls.md | yes | Usage: "An action on this page"; Behaviour: "The action runs once" |
| 1992-controls-06: A button's width fits its name | reference/apple-desktop/1992-controls.md | yes | Best practices: "Fit the button to its label" |
| 1992-controls-11: The default button is the most likely action, if not dangerous | reference/apple-desktop/1992-controls.md | yes | Variants: role table, Primary ("The action people most likely want"); Best practices: "Keep Return on the safe choice" |
| 1992-controls-12: Mark the default with a 3 px black ring separated by 1 px white | reference/apple-desktop/1992-controls.md | no | superseded by the current HIG; components/button.md; the default is the primary (accent) style |
| 1992-controls-14: No default button when the most likely action is dangerous; Return then does | reference/apple-desktop/1992-controls.md | yes | Variants: role table, Danger ("None. Return stays on the safe choice") |
| 1992-controls-15: Cancel may be the safe default | reference/apple-desktop/1992-controls.md | yes | Best practices: "Keep Return on the safe choice"; Variants: Quiet (Cancel) |
| 1992-controls-30: Users respond by button names and positions once a dialog is familiar | reference/apple-desktop/1992-controls.md | yes | Best practices: "Put the primary button last" |
| 1992-dialog-boxes-76: The default is the likely action, not a position; buttons don't move with the | reference/apple-desktop/1992-dialog-boxes.md | yes | Best practices: "Put the primary button last" (position fixed, the primary variant marks the default) |
| 1992-41: Default button is boldly outlined | reference/apple-desktop/1992.md | yes | Variants: Primary; Best practices: "Put the primary button last" |
| 1992-46: Button: clicked to designate, confirm or cancel an action | reference/apple-desktop/1992.md | yes | Usage: "An action on this page"; Variants: role table (Primary, Quiet cancel) |
| 2009-controls-17: Bottom-bar controls need no external label | reference/apple-desktop/2009-controls.md | no | superseded by the current HIG; components/button.md; an icon-only button still needs an accessible name |
| 2009-controls-23: Legacy textured (brushed metal) buttons, 23 px and 18 px heights | reference/apple-desktop/2009-controls.md | no | superseded by the current HIG; apple-foundations/materials.md; period material |
| 2009-controls-24: Buttons initiate an immediate action | reference/apple-desktop/2009-controls.md | yes | Usage: "An action on this page" |
| 2009-controls-26: Use two buttons (Reload, Stop) rather than one dual-purpose button that changes | reference/apple-desktop/2009-controls.md | yes | Variants: Toggle buttons ("Its label stays the same in both states"); Do and don't: Wrap lines pair |
| 2009-controls-32: A push button always contains text, never an image | reference/apple-desktop/2009-controls.md | no | superseded by the current HIG; components/button.md; a button may hold an icon, a label or both |
| 2009-controls-39: Button height fixed per size; width follows the label; too narrow clips the text | reference/apple-desktop/2009-controls.md | yes | Best practices: "Fit the button to its label" and "Keep the label on one line" |
| 2009-controls-64: Prefer gradient buttons and segmented controls over bevel buttons | reference/apple-desktop/2009-controls.md | yes | Variants: Groups, Connected ("also called a segmented control") |
| 2009-controls-70: Do not use round buttons as Help buttons, radio buttons or checkboxes | reference/apple-desktop/2009-controls.md | yes | Variants: Help and image buttons, Help (square, cut corners); Usage: Switch for a setting |
| 2009-design-fundamentals-62: Aqua buttons appear three-dimensional like physical buttons | reference/apple-desktop/2009-design-fundamentals.md | no | superseded by the current HIG; apple-foundations/materials.md; flat with border and state looks |
| 2009-layout-28: Default button has colour, pulses and takes Return | reference/apple-desktop/2009-layout.md | yes | Variants: Primary; Specs: Primary row (accent fill, no pulse) |
| 2009-text-icons-pointers-73: Capsule-style toolbar control icons | reference/apple-desktop/2009-text-icons-pointers.md | no | Dawid's rule: no pills or fully rounded shapes |
| 2009-windows-28: Clicking a toolbar item acts immediately | reference/apple-desktop/2009-windows.md | yes | Variants: Icon buttons, Quiet ("Toolbars, table rows and headers"); Behaviour: "The action runs once" |
| 2009-windows-37: Toolbar items as custom icon buttons or capsule controls | reference/apple-desktop/2009-windows.md | no | Dawid's rule: no pills or fully rounded shapes; icon buttons use the cut-corner shape |
| 2009-windows-63: Bottom bars take only regular or small rectangular toolbar controls; no icon | reference/apple-desktop/2009-windows.md | yes | Sizes: Small ("Toolbars, table rows, popovers"); Best practices: "Show which button matters by its variant" (one height per row) |
| 2009-38: The default button is shown by a pulsing appearance | reference/apple-desktop/2009.md | no | superseded by the current HIG; apple-foundations/motion.md; no looping animation |
| 2009-54: A Help button is a round button with a question mark that opens help for the | reference/apple-desktop/2009.md | no | Dawid's rule: no pills or fully rounded shapes |
| 2009-75: A push button is a rounded rectangle with a text label for an instantaneous | reference/apple-desktop/2009.md | yes | Anatomy: Container ("Cut at 4 px"); Specs: Corner row |
| 2009-77: A round button is a circular push button | reference/apple-desktop/2009.md | no | Dawid's rule: no pills or fully rounded shapes |
| 2014-controls-and-views-07: Push button performs an instantaneous app action and may open another window | reference/apple-desktop/2014-controls-and-views.md | yes | Usage: "An action on this page" and "Opening a menu or a dialog that belongs to this page" |
| 2014-controls-and-views-08: Push button always contains text, never an image | reference/apple-desktop/2014-controls-and-views.md | yes | Variants: Icon buttons (known icons, an aria-label and a Tooltip) |
| 2014-controls-and-views-10: Don't use a push button as a label; use static text | reference/apple-desktop/2014-controls-and-views.md | yes | Usage: "Text that only names something: plain text." |
| 2014-controls-and-views-16: Button width fits its title; height fixed per size | reference/apple-desktop/2014-controls-and-views.md | yes | Best practices: "Fit the button to its label"; Sizes: three fixed heights |
| 2014-controls-and-views-38: Help button is a clear circular button | reference/apple-desktop/2014-controls-and-views.md | no | Dawid's rule: no pills or fully rounded shapes |
| 2014-controls-and-views-143: Bevel buttons, used singly or grouped | reference/apple-desktop/2014-controls-and-views.md | no | superseded by the current HIG; components/button.md; bevel styles are period visual style |
| 2014-controls-and-views-145: Round buttons, images only | reference/apple-desktop/2014-controls-and-views.md | no | Dawid's rule: no pills or fully rounded shapes |
| 2014-windows-62: Toolbar-only control styles; never use them elsewhere | reference/apple-desktop/2014-windows.md | yes | Variants: Quiet ("sits among other buttons or in a toolbar"); one set of variants everywhere |
| 2014-windows-86: Gradient buttons below the source list | reference/apple-desktop/2014-windows.md | no | superseded by the current HIG; apple-foundations/materials.md; no gradients |
| gnc-01-52: Suggested and destructive button styles recolour buttons by function | reference/desktop-guides/gnome-current-guidelines.md | yes | Variants: Primary and Danger |
| gnc-04-07: Toggle buttons for obvious binary modes or settings when space is limited, | reference/desktop-guides/gnome-current-patterns-controls.md | yes | Variants: Toggle buttons (On: accent fill and label, doubled accent edge) |
| gnc-04-09: Suggested action style highlights the next step or call to action | reference/desktop-guides/gnome-current-patterns-controls.md | yes | Variants: Primary |
| gnc-04-11: Only one suggested or destructive button per view | reference/desktop-guides/gnome-current-patterns-controls.md | yes | Best practices: "Use one primary button per area" |
| jlf-04-42: Command buttons 5 px apart, text centred, default height, all buttons in a | reference/desktop-guides/java-2001-ch04-visual-design.md | no | superseded by the current HIG; components/button.md; a button fits its label (button-13) |
| jlf-04-43: The widest label sets padding of 12 px each side and the width for the whole | reference/desktop-guides/java-2001-ch04-visual-design.md | no | superseded by the current HIG; components/button.md; a button fits its label (button-13) |
| jlf-04-44: Let any button in the group be the one that sets the width (locale changes the | reference/desktop-guides/java-2001-ch04-visual-design.md | no | superseded by the current HIG; components/button.md; a button fits its label (button-13) |
| jlf-05-25: A flush 3D border shows a button is clickable | reference/desktop-guides/java-2001-ch05-application-graphics.md | yes | Specs: Secondary row (--rule-strong edge); States: Hover |
| jlf-10-03: Command button: rectangular border, short text (often one word) naming the | reference/desktop-guides/java-2001-ch10-basic-controls.md | yes | Anatomy: Icon and Label; Best practices: "Take the label's words from Writing" |
| jlf-10-08: Default button: heavier border, Enter activates it, most frequent action, OK by | reference/desktop-guides/java-2001-ch10-basic-controls.md | yes | Variants: Primary; Best practices: "Use one primary button per area" |
| nx93-01-26: A button is the primary control for starting an action or setting a state | reference/desktop-guides/nextstep-1993-ch01-visual-guide.md | yes | Usage: "An action on this page"; Variants: Toggle buttons |
| nx93-01-27: Simple buttons are a word or picture on a raised-looking rectangle | reference/desktop-guides/nextstep-1993-ch01-visual-guide.md | yes | Specs: Elevation row (flat at rest and on hover); Primary and Secondary rows |
| nx93-07-06: Buttons set a state or start an action, and are used for dismissing choices in | reference/desktop-guides/nextstep-1993-ch07-controls.md | yes | Usage: "Turning a setting on or off: Switch" |
| nx93-07-16: A one-state button does not change its action with state; provide one button | reference/desktop-guides/nextstep-1993-ch07-controls.md | yes | Do and don't: Wrap lines pair (the label never swaps) |
| nx93-07-24: A state-labelled button (AM/PM) is used only where what it labels is clearly | reference/desktop-guides/nextstep-1993-ch07-controls.md | no | superseded by the current HIG; components/button.md; a toggle is on or off and keeps one label (button-71, button-73) |
| o06-03-14: A button group of related controls can sit inside a group | reference/desktop-guides/office-2006-ribbon-controls.md | yes | Variants: Groups, Connected |
| o06-03-15: Large controls always have a text label | reference/desktop-guides/office-2006-ribbon-controls.md | yes | Sizes: Large (shown with a label); Anatomy: Label |
| o06-03-22: Small control labels never use two lines | reference/desktop-guides/office-2006-ribbon-controls.md | yes | Best practices: "Keep the label on one line" |
| o06-06-30: The arrow has no border and looks flat when normal | reference/desktop-guides/office-2006-visual-appearance.md | yes | Variants: Icon buttons, Quiet (no edge at rest) |
| w95-07-79: A command button carries out its command on release over it; pressing shows the | reference/desktop-guides/windows-1995-ch07-menus-controls-toolbars.md | yes | Behaviour, first row: the action runs when the press is released over the button; sliding off cancels it |
| w95-11-49: Other activating commands such as Play show their own control set (Rewind, | reference/desktop-guides/windows-1995-ch11-ole-objects.md | no | superseded by the current HIG; components/button.md; media transport controls are not part of this system's buttons |
| w95-12-36: Shortcut "do it" buttons in a step open the dialog or object for the user | reference/desktop-guides/windows-1995-ch12-user-assistance.md | yes | Usage: "Inside a tip or a message, opening the setting it names" |
| w95-12-57: Wizards can be reached from toolbar buttons or icons such as templates | reference/desktop-guides/windows-1995-ch12-user-assistance.md | yes | Owned by form (steps with Back and Next; Tabs' Usage links Form) |
| w95-12-59: Bottom buttons: < Back (disabled or removed on page 1), Next >, Finish, Cancel | reference/desktop-guides/windows-1995-ch12-user-assistance.md | yes | Owned by form (steps with Back and Next; Tabs' Usage links Form) |
| w95-13-28: Command buttons use a raised button style that sinks when pressed | reference/desktop-guides/windows-1995-ch13-visual-design.md | yes | States: Pressed; Specs: Hover and pressed layers |
| w95-13-33: A pressed command button shifts its label one pixel down and right | reference/desktop-guides/windows-1995-ch13-visual-design.md | yes | Specs: Hover and pressed layers (a primary button darkens) |
| w95-13-35: A command button that represents a property shows its set state with a pressed | reference/desktop-guides/windows-1995-ch13-visual-design.md | yes | Variants: Toggle buttons (On: accent fill, label and doubled edge) |
| w95-13-55: Keep buttons a consistent length; one may be larger when consistency costs too | reference/desktop-guides/windows-1995-ch13-visual-design.md | no | superseded by the current HIG; components/button.md; a button fits its label (button-13) |
| w99-08-80: A command button is a rectangle with a text, graphic or both label that runs an | reference/desktop-guides/windows-1999-ch08-menus-controls-toolbars.md | yes | Anatomy: Container, Icon, Label |
| w99-08-82: The command runs on release over the button; releasing elsewhere does nothing | reference/desktop-guides/windows-1999-ch08-menus-controls-toolbars.md | yes | Behaviour, first row: the action runs when the press is released over the button; sliding off cancels it |
| w99-12-115: Disable Convert to for linked objects, disable Activate as if no types are | reference/desktop-guides/windows-1999-ch12-ole-objects.md | no | superseded by the current HIG; components/button.md; object linking does not exist in a web app |
| w99-13-84: A shortcut or "do it" button performs a step (opens a dialog or property sheet) | reference/desktop-guides/windows-1999-ch13-user-assistance.md | yes | Usage: "Inside a tip or a message, opening the setting it names" |
| w99-14-41: Command button border: top and left outer highlight, inner face; bottom and | reference/desktop-guides/windows-1999-ch14-visual-design.md | yes | Specs: Secondary row (edge) and Elevation row (flat) |
| w99-14-51: Command button pressed: sunken border and label moves one pixel down and right | reference/desktop-guides/windows-1999-ch14-visual-design.md | yes | Specs: Hover and pressed layers |
| w99-14-59: Mixed toolbar button: checkerboard background and a monochrome shadow-colour | reference/desktop-guides/windows-1999-ch14-visual-design.md | no | superseded by the current HIG; components/button.md; a toggle is on or off and keeps one label (button-71, button-73) |
| w99-14-64: A set but unavailable graphic button drops the checkerboard and combines both | reference/desktop-guides/windows-1999-ch14-visual-design.md | yes | Variants: Toggle buttons ("An on toggle takes hover, pressed and disabled over its accent fill.") |
| w99-14-70: A hot-tracked settable toolbar button changes background from set colour to | reference/desktop-guides/windows-1999-ch14-visual-design.md | yes | Variants: Toggle buttons ("An on toggle takes hover, pressed and disabled over its accent fill.") |
| w99-14-142: Command buttons 14 DLUs high by 50 DLUs wide | reference/desktop-guides/windows-1999-ch14-visual-design.md | yes | Sizes: Small, Default, Large; Specs: Height and Side padding rows |
| w99-14-152: Buttons are one consistent length; one may be larger if needed | reference/desktop-guides/windows-1999-ch14-visual-design.md | no | superseded by the current HIG; components/button.md; a button fits its label (button-13) |
