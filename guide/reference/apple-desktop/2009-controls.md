---
session_id:
  - 0324ba22-5562-49e1-9882-8a51a75e26ba
title: "Apple Human Interface Guidelines (2009): Controls, window-frame controls, buttons and selection controls"
document: "Apple Human Interface Guidelines (2009)"
source: https://aresluna.org/ui-style-guides/Apple%20Mac/Apple%20Human%20Interface%20Guidelines%20%282009%29.pdf
pdf_pages: "255-310"
printed_pages: "255-310"
chapters: [Controls]
read: in full
guide_pages: [principles, button, layout, interaction, top-bar, app-shell, icons, page-header, tabs, writing, tooltip, accessibility, typography, spacing, shape, progress, checkbox-radio, switch, text-styles, menu, colour, popover-dialog, data-table, surface, select, form, text-field, elevation, images, chart]
---

# Apple Human Interface Guidelines (2009): Controls, window-frame controls, buttons and selection controls

## Chapter structure

Chapter 15, "Controls", opens with general rules (use standard controls, use only the regular, small and mini sizes,
never resize a control vertically, never measure the book's figures). It then covers Window-Frame Controls (toolbar
and bottom-bar controls), Buttons and Selection Controls; this note runs to the stepper and the placard (PDF 310).
Each control has the same sub-sections: Usage, Contents and Labeling, Specifications (control sizes, label spacing
and fonts, icon sizes, control spacing) and Implementation (Interface Builder and AppKit class). Figures are
screenshots of Leopard apps (Finder, Mail, iCal, System Preferences) with callouts; there is one table (15-1,
window-frame control appearance by window and control state). Rules are prose and bulleted metric lists; there are
no "Don't" captions. PDF page numbers equal the printed page numbers in this part.

## Rules

### Controls

#### (Chapter introduction)

- Controls are graphic objects that cause instant actions or visible results when manipulated.
- One dimension of a control (usually the height) is fixed and should not be changed.
- You are strongly encouraged to use standard, system-provided controls: they update with the system look, and
  familiar controls let users predict how to operate the app.
- Use only the standard control sizes: regular, small and mini. Most apps look best with regular size; small and mini
  work when space is very limited, such as in a panel.
- Avoid vertically resizing controls; in 10.5 and later it produces a look that does not harmonise with the window.
- Never measure the images in the book to build controls; they do not show precise measurements or colours.

#### Window-Frame Controls

- The window frame is the title bar, toolbar and bottom bar; the body lies between. Some controls are made only for
  the frame and must not be used in the body; most body controls must not be used in the frame.
- Three body controls may also go in frame areas: icon buttons (including with a pop-up menu), Action menus and
  search fields. If the toolbar has any other control type, remove it.

##### Determining the State of a Window-Frame Control from its Appearance

- The background (bezel) shows the window's active state; the icon (glyph) shows whether the control is enabled.
- Table 15-1: active window, enabled control = active bezel, enabled glyph; active window, disabled = active bezel,
  disabled glyph; inactive window, enabled = inactive bezel, enabled glyph (disabled glyph if the control does not
  support click-through); inactive window, disabled = inactive bezel, disabled glyph.
- In an inactive window a capsule toolbar control that supports click-through shows the active bezel on hover.
- You may supply separate icons for the enabled and disabled states; otherwise the change is automatic.

##### Rectangular-Style Toolbar Controls

- Usable in both toolbar and bottom bar. Behaves as push button, toggle button, segmented control or pop-up menu.
- Toolbar: frequently used commands and objects. Bottom bar: controls that directly affect the contents or
  organisation of the window body; important but less frequently used than toolbar controls.
- Contents: text or icons; a button may add a downward arrow for a pop-up menu. A segmented control holds text or
  icons, never a mix.
- An icon's meaning must be clear and unambiguous; prefer system-provided images (plus, accounts, locked).
- Text is a noun (phrase) for an object, setting or state, or a verb (phrase) for an action, in title-style
  capitalization.
- A toggle-style control must clearly show the correct state. In a toolbar supply two labels, one for the on state
  and one for the off state, and describe both states in the help tag (toolbar or bottom bar).
- You must supply a descriptive label for every toolbar control so users can show Icon & Text or Text Only. Bottom-bar
  controls need no external label.
- Sizes: regular, small, mini. Toolbar: regular by default, but supply small for customisation. Bottom bar: regular or
  small to suit the bar.
- Fonts: regular = system font; small = small system font; mini = mini system font.
- Spacing: 8 px between controls (automatic; can change with the external label's length).
- Implementation: Round Textured Button; on-state glow via Select Any segmented control or toggle button without an
  alternate image (AppKit detail).

##### Capsule-Style Toolbar Controls

- Toolbar only, never a bottom bar. Push button, toggle or segmented control.
- If the toolbar uses capsule controls and a bottom bar is needed, use rectangular-style controls in both, so styles
  do not mix in one window.
- Same content rules as rectangular: text or images, never mixed across segments; clear icons; noun or verb labels in
  title-style capitalization; a descriptive external label for every toolbar control.
- Sizes regular, small, mini; regular by default, supply small for customisation. A custom icon must not extend into
  the end-cap space.
- Fonts: system, small system, mini system. Spacing: 8 px between controls.
- Implementation: a segmented control; one segment for a standalone button.

##### Legacy Toolbar Controls

- Brushed-metal windows and textured buttons are gone in 10.5. A textured button 23 px high (regular) or 18 px
  (small) becomes a rectangular toolbar control automatically; default textured height is 20 px. Transitional only.

#### Buttons

- Buttons initiate an immediate action. If a button starts an indeterminate process, dim it until the process
  completes and give status feedback.
- For two opposing functions (Reload and Stop) consider two separate buttons rather than one dual-purpose button: a
  click may be processed after the button has changed state. If you must use one, track the state change and give
  immediate, informative feedback.
- Button controls are for the window body, not the frame; the icon button is the one exception.

##### Push Buttons

- A push button performs an instantaneous action (save, complete a dialog, acknowledge an error). Body only.
- Do not use a push button to indicate a state (use a checkbox), as a label (use static text), or with a menu (use a
  bevel button).
- A push button always contains text, never an image (use a bevel button for an image).
- Label: a verb or verb phrase for the action (Save, Close, Print, Delete, Change Password). Be specific: "Choose
  Picture…" beats "Choose…". Do not add "now" (Scan Now).
- Title-style capitalization. Use an ellipsis when the button opens another window, dialog or app to complete the
  action.
- All push buttons are clear (no colour) except the default button, which performs a safe action and responds to
  Return or Enter. When the user presses a non-default button such as Cancel, it takes the colour and the default
  button loses it.
- Sizes regular, small, mini; height fixed per size; width set by label; too narrow and the end caps clip the text.
- Label text has no shadow or other effects; fonts system, small system, mini system.
- Spacing: far enough apart to click one easily; a destructive button (Delete) sits farther from safe buttons than
  these minimums. Regular: at least 12 px between buttons, horizontal or stacked; small: at least 10 px; mini: at
  least 8 px.

##### Icon Buttons

- Behaves like a bevel button with no visible edge; the whole button is clickable, not just the icon.
- Used mainly for clickable icons in a toolbar. Do not mix with rectangular or capsule toolbar controls; never in a
  bottom bar. May carry a pop-up menu.
- Contains an icon and an optional user-visible text label; may show a single downward arrow for a pop-up menu.
- Label names a thing (Network, Accounts) or an action (Mask, Show Art). Users can hide the label, so the icon must
  be clear on its own.
- Hit target: about 10 px margin around icon and label (example: 32 x 32 icon in a 53 x 53 hit target).
- Label in the small system font, below the icon. Icons work best between 24 x 24 and 32 x 32 px.
- Spacing: for 24 x 24 or larger icons, at least 8 px between button edges (not icon edges).

##### Scope Buttons

- Used only in scope bars and filter rows; never in the toolbar, bottom bar or elsewhere in the body.
- Recessed style: types, groups or locations that narrow a search (Dictionary sources, "All"). Round rectangle style:
  save a set of search criteria and set or change criteria (Finder search rows, Save button).
- Usually text, may be images; prefer system images.
- Round rectangle style in regular, small, mini; height fixed, width yours.
- Text in the view font (12-point Lucida Grande): bold for recessed, regular for round rectangle.

##### Gradient Buttons

- An instantaneous action related to a view such as a source list (add and remove items). Push, toggle or pop-up
  behaviour (Mail: New Mailbox, Show/Hide Activity, Action menu).
- Not in the window frame; in a bottom bar use a rectangular toolbar control.
- Images only, no text: the tie to the view makes a label unnecessary. Prefer system images (Action, Add).
- Regular size only. Several in a row abut each other. If not attached to the view, leave 12 px between the view's
  bottom edge and the buttons.

##### The Help Button

- Opens a help page for the button's context. Use the standard Help button (question mark), not a custom one.
- In dialogs and drawers it goes lower-left or lower-right. With OK and Cancel (or other dismiss buttons): lower-left,
  vertically aligned with the buttons. Without them (preferences window): lower-right.
- 20 px in diameter; at least 12 px from other elements.

##### Bevel Buttons

- Multipurpose body button: alone as a push button, or grouped as radio buttons or checkboxes (text alignment).
- Square or rounded corners; square when space is tight or buttons adjoin. Seldom used since 10.4; consider gradient
  buttons and segmented controls instead.
- In the frame use a rectangular toolbar button.
- Text, icons or images, plus an optional downward arrow for a pop-up menu. Images must be clear. Text label in the
  label font (10-point Lucida Grande Regular), placed anywhere relative to the icon.
- As a push button the label is a verb phrase; as radio or checkbox sets, a noun for a setting or value.
- Sizes vary; 20 x 20 px recommended in a tool panel. Largest icon 32 x 32 px; 5 to 15 px margin between icon and
  edge (closer to 15 with icon plus label; example 58 x 57 button).
- Spacing: rounded bevel buttons with 24 x 24 or larger icons, at least 8 px apart; otherwise they butt together.

##### Round Buttons

- An immediate action like a push button but with no text; seldom used; a gradient button with an image may replace
  it. Typically navigation controls.
- Never a Help button; never as radio buttons or checkboxes.
- Images only; a single letter is treated as an icon.
- Regular 25 px diameter, small 20 px; no mini. Leave 12 px between round buttons or to another element.

### Selection Controls

- Single or multiple selection from several items. Body only; the icon button with a pop-up menu may also go in a
  toolbar.

#### Radio Buttons

- A set of mutually exclusive but related choices. For several-at-once use checkboxes; for one accept-or-reject
  setting use a checkbox, never a single radio button.
- At least two items, a maximum of about five; more than five, consider a pop-up menu.
- A radio button never initiates an action, though choosing one may change state (enable dependent controls).
- No text or image inside the button; each has a text label in sentence-style capitalization.
- A set is never dynamic: contents and labels do not change with context.
- Fonts system, small system, mini system for both the introductory label and button labels.
- Introductory label (colon) to control: regular 8 px, small 6 px, mini 5 px.
- Usually stacked vertically to stress exclusivity. Horizontal: space by the longest label so gaps are consistent.
  Vertical: regular 6 px, small 6 px, mini 5 px between controls.
- Align the introductory label's baseline with the first button's label baseline.

#### Checkboxes

- A state, action or value that is on or off. In a group each is independent unless dependency is shown, for example
  a subordinate checkbox indented below its superior one. A checkbox may enable or disable another control.
- Use for two opposite states; for one-of-many use radio buttons. Hierarchies of dependent on-off choices use
  indentation; dependent boxes are unavailable until the parent is checked.
- Each label clearly implies two opposite states; if no unambiguous label exists, use a pair of radio buttons.
- Sentence-style capitalization, unless the value is the title of a capitalised element.
- When a selection holds more than one state, show a dash (mixed state), consistent with menus.
- Fonts system, small system, mini system. Introductory label on the first line: colon to control 8 / 6 / 5 px;
  align baselines. Label above the group: 8 px to the first checkbox.
- Usually vertical. Stacked spacing: regular 8 px, small 8 px, mini 7 px.

#### Segmented Controls

- Two or more segments acting as radio buttons or checkboxes; a click on a segment does something immediately. The
  body style must not go in the frame.
- Use for a few closely related choices affecting a selected object, or to change views or panes. It looks like a tab
  view but is not attached to the panes.
- Do not use a segmented control with plus and minus for add and delete in a source list: use a rectangular toolbar
  control in a bottom bar or a gradient button in the body.
- Icons or text, never both; with icons a text label may sit below. Text: a noun (phrase) for a view or object in
  title-style capitalization.
- Height fixed per size; make every segment the same width (a different width implies different behaviour or
  importance).
- Fonts system, small system, mini system, inside and below. Icons: regular 17 x 15, small 14 x 13, mini 12 x 11 px.

#### Icon Buttons and Bevel Buttons with Pop-Up Menus

- A single downward arrow. The image either shows the current selection (like a pop-up menu) or stays fixed as the
  menu title. The icon-button form may be used in a frame area.

#### Pop-Up Menus

- A list of mutually exclusive choices in a dialog or window (body version).
- Press to open, drag to choose; the chosen item flashes briefly and shows in the closed menu. Moving outside without
  releasing keeps the current value; an exploratory press does not select a new value.
- Up to 12 mutually exclusive choices the user need not see all the time; can replace six or more radio buttons.
- Avoid submenus in a pop-up menu: they hide choices and are hard to use.
- Avoid pop-up menus for more than 12 items (use a scrolling list unless space is restricted), when the number of
  items can change, and when several can be chosen at once (use checkboxes or a pull-down menu with checkmarks).
- Usually a label to the left, sentence-style capitalization (exception: as a group-box title).
- Has a double-arrow indicator. Items are nouns or adjectives, never verbs (commands go in a pull-down menu); item
  labels in title-style capitalization. A checkmark marks the current value when open.
- A command that affects the menu's own contents (Add Printer…) goes at the bottom, below a separator.
- Height fixed per size; width fits the longest item; stacked pop-up menus share one width.
- Item text proportional to size; the introductory label is the emphasised (bold) version of the same font.
  Regular: system font, 9 px from the left edge and at least 9 px from the arrows; label colon 8 px from the control.
  Small: 7 px and 7 px; label 6 px. Mini: 5 px and 5 px; label 5 px.
- Stacked spacing: regular at least 10 px, small at least 8 px, mini at least 6 px.
- Figure 15-31 (pop-up menu with an introductory label and menu-item text, "Size: Large") prints no values or callouts. Figure 15-32 (pop-up menus stacked vertically, "Color: Green", "Kind: Square") prints only the callout "Regular-size pop-up menu" and no values.

#### Action Menus

- A pop-up menu that replaces an application-wide contextual menu (Finder toolbar); may be used in a frame area.
- Use for a visible shortcut to a handful of useful commands: contextual menus are hidden, hard to discover and
  remember. Also at the bottom of a list view or source list for commands on its items (Mail).
- Do not place it anywhere else in the body: objects with contextual menus can be anywhere, so there is no consistent
  place for it.
- Shows only the system Action icon (gear) and the downward arrow; use the system icon so users know it.
- Contents follow contextual-menu rules: every item also available as a menu command; no keyboard shortcuts shown.
- No label, except a toolbar label for Icon & Text or Text Only display.
- Icon regular and small; spacing per rectangular toolbar control or gradient button.

#### Combination Boxes

- A text field combined with a drop-down list: likely choices plus a typed item not in the list (Safari minimum font
  size).
- Typing a listed item or its first characters highlights it when the list opens. Typed items are not added to the
  permanent list.
- Open by pressing or clicking the arrow; the list descends from the field, as wide as field plus arrow, with a drop
  shadow. Selecting an item replaces the field text and closes the list. Opened by press: drag to an item; opened by
  click: click it or use Up and Down Arrow. Space, Enter or Return accepts. Clicking outside, including in the field,
  closes the list.
- No multiple selection.
- Default state closed, field empty or showing a default selection that hints at the choices; introduce it with a
  label.
- The list never extends past the arrow box's right edge; long items are truncated.
- Height fixed; width fits the longest item. Fonts and label gaps as pop-up menus: label colon 8 / 6 / 5 px.
- Stacked spacing: regular at least 12 px, small 10 px, mini 8 px.
- Figure 15-37 (combo box with an introductory label and list-item text, "Kind: Combination box") prints no values or callouts.

#### Path Controls

- Shows the file-system path of the selected item (Finder window bottom). Styles: standard, navigation bar, pop up.
- Use to show a location in a way that is not overly technical, and to let users retrace steps.
- Text plus icons. The pop-up style lists every location and a Choose item that opens the Open dialog.
- Standard: regular only; navigation bar and pop up: regular, small, mini. You set the length; when too long, the
  folders between the first and last are hidden.

#### Color Wells

- A small rectangle showing the current colour of a setting; a click opens the Colors window. Several may appear.

#### Image Wells

- A drag-and-drop target for an icon or picture. Do not use image wells in place of push or bevel buttons.
- Some must always hold an image; if the user can clear one, provide the standard Edit menu commands and Clipboard
  support.

#### Date Pickers

- Two styles: text field plus stepper; graphical calendar and clock.
- Text and stepper: for tight space and specific selections; can show date (month, day, year or month and year) and
  time (hour, minute, second or hour and minute) or either alone. Adjust with the arrows or by selecting a field and
  typing.
- Graphical: for browsing days, or where a clock face suits the app. Month by left and right arrows at the upper
  left; day by clicking; time by dragging the clock hands.

#### Command Pop-Down Menus

- Like a pull-down menu but inside a window; commands that affect that window's contents (Colors window).
- Use only when the window is shared among windows or applications. Do not duplicate the Colors window's own menu.
- 3 to 12 commands; items need not be mutually exclusive.
- No introductory label; the closed menu always shows the same text as its title (a pop-up menu shows the current
  item). A single downward arrow; may show checkmarks beside active items.
- Specifications as pop-up menus.

#### Sliders

- Choose from a continuous range. Linear (horizontal or vertical) or circular; circular sliders can spin past the
  start and end point.
- Sliders give live feedback while dragging. Choose the form from the user's mental model of similar real-world
  controls (circular for an angle of 0 to 360 degrees; linear for a range from small to never).
- Show tick marks when users must understand the scale or pick specific values; omit them when specific values do not
  matter.
- Thumb: directional (points at a value; for tick marks) or round (for no tick marks). A circular slider has a dimple.
- With tick marks label at least the start and end values, in numbers or words; label interior marks when users cannot
  deduce them (unequal intervals). Give the slider an introductory label.
- Linear: regular, small, mini; circular: regular, small. Horizontal heights: regular directional 19 px (25 with
  ticks), round 15; small directional 14 (19), round 12; mini directional 11 (17), round 10. Vertical widths: regular
  18 (24), round 15; small 14 (19), round 11; mini 11 (17), round 10. Circular diameters: regular 32 with ticks, 24
  without; small 22 with, 18 without.
- Range labels: regular and small in the label font, mini in 9-point label font.
- Between linear sliders: regular at least 12 px, small 10 px, mini 8 px.

#### The Stepper Control (Little Arrows)

- Increments or decrements a value, usually beside a text field (editable or not) showing it.
- Regular, small, mini; fixed dimensions. Gap to the text field: regular 2 px, small 2 px, mini 1 px.
- Figure 15-53 (a regular-size stepper control, "8:00 AM") prints no values. Figure 15-54 (a placard) shows "125%" and "Page 1 of 1" as sample content, with no measurements.

#### Placards

- A small control at the bottom of a document window showing information such as page number or magnification,
  usually a pop-up menu left of the horizontal scroll bar.
- Do not add other commands to a placard's menu; use an Action menu.
- 15 px high; text in the small system font or the label font.

## What still holds

- Use standard controls and a small fixed set of sizes; never stretch a control's fixed height.
- A button starts an action now; it never shows state, never labels, and its label is a specific verb phrase without
  "now". An ellipsis marks a button or item that opens another step.
- One default (primary) button per dialog, the only coloured one; destructive buttons sit apart from safe ones.
- Radio buttons for one of two to about five; checkboxes for independent on-off; a pop-up (select) for up to 12;
  a scrolling list beyond that. A mixed state shows a dash.
- Control groups never change their contents with context; dependent options are indented under their parent.
- A segmented control holds icons or text, not both, with equal segment widths.
- Contextual-menu commands must also exist in visible menus; an Action menu makes them visible.
- Toolbar items need a text label; icon-only controls need a clear icon and a help tag (tooltip).
- Label and control alignment: introductory labels share the first option's baseline and sit a fixed gap from it.
- Not taken: Aqua bezels, capsule and round shapes, gradients, Lucida Grande, the period's pixel sizes, the window
  frame versus body split as a styling rule, title-style capitalization (this system uses sentence case).

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| 2009-controls-01 | Use standard, system-provided controls so users can predict how they work. | adopt | Use the system's c-* components, not one-off controls. | principles, button |
| 2009-controls-02 | Offer only three control sizes (regular, small, mini); regular by default, smaller only where space is tight. | adapt | Two densities: comfortable (40 px rows) and compact (32 px); components take the size tokens of their density. | layout, button |
| 2009-controls-03 | Never resize a control's fixed height. | adopt | Heights come from size tokens only. | interaction, button |
| 2009-controls-04 | Never measure the book's figures to build controls. | leave | outside the desktop-only scope; a note about the printed book, not a design rule. | principles |
| 2009-controls-05 | Window-frame controls differ from window-body controls; body controls stay out of the frame and vice versa. | adapt | The top bar takes only icon buttons, menus and the search field; body pages use the full set. No separate frame style. | top-bar, app-shell |
| 2009-controls-06 | Only icon buttons, Action menus and search fields may cross into the toolbar; remove other control types. | adapt | Top bar holds icon buttons with labels, a menu trigger and search. | top-bar |
| 2009-controls-07 | A frame control's bezel shows the window's active state; its glyph shows enabled or disabled. | leave | outside the desktop-only scope; the system's pages do not draw an inactive-window state. | interaction |
| 2009-controls-08 | Supply separate enabled and disabled icons, or let the system dim them. | adapt | Disabled uses the interaction page's disabled look; one icon, dimmed by token. | interaction, icons |
| 2009-controls-09 | Rectangular toolbar controls act as push button, toggle, segmented control or pop-up menu, in toolbar and bottom bar. | adapt | The system's button and segmented variants cover these roles; no separate toolbar style. | button, top-bar |
| 2009-controls-10 | Toolbar holds frequently used commands; a bottom bar holds less frequent controls that affect the body's contents. | adapt | Frequent commands go in the top bar or page header; view-level actions sit at the view they affect. | top-bar, page-header |
| 2009-controls-11 | A segmented toolbar control holds text or icons, never a mix. | adopt | | tabs, button |
| 2009-controls-12 | An icon in a control must have a clear, unambiguous meaning; prefer system images. | adopt | Draw from the system's icon set. | icons |
| 2009-controls-13 | Toolbar control text is a noun for an object, setting or state, or a verb for an action. | adopt | | writing, top-bar |
| 2009-controls-14 | Toolbar, push button, segmented and tab labels use title-style capitalization. | leave | superseded by the current HIG: reference/apple-foundations/writing.md; one case per element type, and this system uses sentence case. | writing |
| 2009-controls-15 | A toggle control must show the right state; supply on and off labels and describe both in the help tag. | adapt | A toggle button shows selected with the selected state look and aria-pressed; its tooltip names the action for the current state. | button, tooltip, accessibility |
| 2009-controls-16 | Every toolbar control has a descriptive text label so users can show text. | adapt | Every icon-only control has an accessible name and a tooltip; an icon that acts has a label. | icons, top-bar, accessibility |
| 2009-controls-17 | Bottom-bar controls need no external label. | leave | superseded by the current HIG: reference/components/button.md; an icon-only button still needs an accessible name. | button |
| 2009-controls-18 | Toolbar controls: regular by default, small for customisation; fonts system, small system, mini system. | adapt | Top bar controls use the compact size tokens and the label text style. | top-bar, typography |
| 2009-controls-19 | 8 px between toolbar controls. | adopt | --s2 (8 px) gap in the top bar's Row. | top-bar, spacing |
| 2009-controls-20 | Capsule-style toolbar controls, toolbar only. | leave | Dawid's rule: no pills or fully rounded shapes; capsule shape. | shape |
| 2009-controls-21 | Do not mix control styles in one window (capsule in toolbar with rectangular in bottom bar). | adopt | One button style family across the whole app. | button, principles |
| 2009-controls-22 | A custom icon must not extend into a control's end caps. | adapt | Icons sit inside the button's padding; never touch the edge. | icons, button |
| 2009-controls-23 | Legacy textured (brushed metal) buttons, 23 px and 18 px heights. | leave | superseded by the current HIG: reference/apple-foundations/materials.md; period material. | button |
| 2009-controls-24 | Buttons initiate an immediate action. | adopt | | button |
| 2009-controls-25 | A button that starts an indeterminate process is dimmed until done, with status feedback. | adapt | The button shows its loading state (spinner plus label) and is not clickable again until done. | button, progress |
| 2009-controls-26 | Use two buttons (Reload, Stop) rather than one dual-purpose button that changes state. | adopt | | button |
| 2009-controls-27 | If one dual-purpose button is unavoidable, process clicks against the state at the click and give immediate feedback. | adopt | | button, interaction |
| 2009-controls-28 | Push buttons belong in the body, not the frame. | adapt | Text buttons go in pages, dialogs and page headers; the top bar uses icon buttons. | button, top-bar |
| 2009-controls-29 | Do not use a push button to show state; use a checkbox. | adopt | Or a switch. | button, checkbox-radio, switch |
| 2009-controls-30 | Do not use a push button as a label; use static text. | adopt | | button, text-styles |
| 2009-controls-31 | Avoid attaching a menu to a push button; use a dedicated menu button. | adapt | A menu trigger is a button variant with a trailing indicator that opens a menu. | button, menu |
| 2009-controls-32 | A push button always contains text, never an image. | leave | superseded by the current HIG: reference/components/button.md; a button may hold an icon, a label or both. | button |
| 2009-controls-33 | Push button label is a verb or verb phrase for its action. | adopt | A verb and its object. | button, writing |
| 2009-controls-34 | Label as specifically as possible ("Choose Picture…" not "Choose…"). | adopt | | writing, button |
| 2009-controls-35 | Do not add "now" to a button label. | adopt | | writing, button |
| 2009-controls-36 | Use an ellipsis when the button opens another window or dialog to complete the action. | adopt | | writing, button, menu |
| 2009-controls-37 | All push buttons are uncoloured except the default button, which performs a safe action and answers Return or Enter. | adapt | One primary (accent) button per area, placed last; Enter activates it in dialogs. | button, colour, popover-dialog |
| 2009-controls-38 | Pressing a non-default button moves the colour to it from the default. | leave | superseded by the current HIG: reference/components/button.md; the pressed state uses the interaction page's pressed look. | interaction |
| 2009-controls-39 | Button height fixed per size; width follows the label; too narrow clips the text. | adopt | Width from padding and label; never clip a label. | button |
| 2009-controls-40 | Button label text has no shadow or other effects. | adopt | | button, typography |
| 2009-controls-41 | Push button fonts: system, small system, mini system by size. | adapt | Button label uses the label text style at both densities. | typography, text-styles |
| 2009-controls-42 | Space buttons so each is easy to hit: at least 12 px (regular), 10 px (small), 8 px (mini). | adapt | --s3 (12 px) between buttons in comfortable density, --s2 (8 px) in compact. | button, spacing |
| 2009-controls-43 | Put a destructive button farther from safe buttons than the normal gap. | adopt | Danger button separated from Cancel and the primary in dialogs. | button, popover-dialog |
| 2009-controls-44 | Icon button: no visible edge, the whole button area is clickable, not just the icon. | adopt | Whole visible shape plus padding is the target, at least 28 px. | interaction, button |
| 2009-controls-45 | Do not mix icon buttons with bordered toolbar controls; never in a bottom bar. | adapt | One icon-button style in the top bar. | top-bar |
| 2009-controls-46 | Icon button label names a thing or an action; the icon must be clear without the label. | adopt | | icons, writing |
| 2009-controls-47 | Icon button hit target: about 10 px margin around icon and label. | adapt | Icon buttons reach at least 28 px with padding around a 16 or 20 px icon. | interaction, icons |
| 2009-controls-48 | Icon-button label in small system font below the icon. | leave | superseded by the current HIG: reference/patterns/top-bar.md; top-bar icon buttons carry a tooltip, not a label below. | top-bar |
| 2009-controls-49 | Icon button icons 24 x 24 to 32 x 32 px. | adapt | Icon sizes are 14, 16 and 20 px (20 in the top bar). | icons |
| 2009-controls-50 | At least 8 px between icon button edges. | adopt | --s2 gap. | spacing, top-bar |
| 2009-controls-51 | Scope buttons only in scope bars and filter rows, never in toolbars or loose in the body. | adapt | Filter chips or a segmented choice sit in the filter row above a table or results list. | data-table, tabs |
| 2009-controls-52 | Recessed scope buttons narrow a search; round-rectangle scope buttons save or set criteria. | adapt | Scope choice is a segmented control; saving a search is a normal button. | data-table, button |
| 2009-controls-53 | Scope button text in 12-point Lucida Grande, bold for recessed. | leave | superseded by the current HIG: reference/apple-foundations/typography.md; the system's faces and label style. | typography |
| 2009-controls-54 | Gradient buttons give add, remove and Action functions tied to a list or view, directly below it. | adapt | Add and remove icon buttons sit in the view's own header or footer row, next to the list they act on. | data-table, button |
| 2009-controls-55 | Gradient buttons hold images, not text, since the view gives context. | adapt | Icon-only is allowed there, with an accessible name and tooltip. | icons, accessibility |
| 2009-controls-56 | Prefer system images (Add, Action) over custom ones. | adopt | Use the set's add and more icons. | icons |
| 2009-controls-57 | Gradient buttons in a row abut; 12 px from a view they are not attached to. | adapt | Attached buttons share edges, square where frames meet; detached ones sit --s3 below. | shape, spacing |
| 2009-controls-58 | Gradient button look. | leave | superseded by the current HIG: reference/apple-foundations/materials.md; no gradients. | surface |
| 2009-controls-59 | Use the standard Help button, never a custom one. | adapt | One help icon button (question icon) drawn the same everywhere. | button, icons |
| 2009-controls-60 | Help button lower-left in dialogs with OK and Cancel; lower-right where there are none. | adapt | In a dialog footer, help sits at the left, opposite the action buttons. | popover-dialog |
| 2009-controls-61 | Help button is 20 px round, at least 12 px from other elements. | leave | Dawid's rule: no pills or fully rounded shapes; a round button. | shape |
| 2009-controls-62 | Bevel buttons work alone as push buttons or in groups as radio buttons or checkboxes. | adapt | Grouped exclusive buttons are a segmented control. | tabs, button |
| 2009-controls-63 | Bevel buttons: rounded or square corners, square when adjoining. | adapt | Cut corners; square where two frames meet. | shape |
| 2009-controls-64 | Prefer gradient buttons and segmented controls over bevel buttons. | adopt | | button |
| 2009-controls-65 | A bevel button may combine text and icon, the text placed anywhere around it; label in 10-point label font. | adapt | Icon before label, 8 px gap, label text style. | button, icons |
| 2009-controls-66 | Bevel push-button labels are verbs; radio or checkbox sets are nouns for a setting. | adopt | | writing |
| 2009-controls-67 | Bevel button 20 x 20 px in a tool panel; icon at most 32 x 32 with 5 to 15 px margin. | adapt | Tool icon buttons follow the 28 px minimum target and the icon sizes. | interaction, icons |
| 2009-controls-68 | Bevel buttons with large icons 8 px apart; otherwise they butt together. | adopt | | spacing |
| 2009-controls-69 | Round buttons: image-only, for navigation; 25 and 20 px diameters; 12 px spacing. | leave | Dawid's rule: no pills or fully rounded shapes; round buttons. | shape |
| 2009-controls-70 | Do not use round buttons as Help buttons, radio buttons or checkboxes. | adopt | Each role uses its own control. | button |
| 2009-controls-71 | A single letter in an image-only button is treated as an icon. | adopt | | icons |
| 2009-controls-72 | Selection controls belong in the body; only the icon button with a menu may go in the toolbar. | adapt | Same as 05. | top-bar |
| 2009-controls-73 | Radio buttons for a set of mutually exclusive related choices. | adopt | | checkbox-radio |
| 2009-controls-74 | For several at once use checkboxes; for one accept-or-reject setting use one checkbox, never a single radio. | adopt | | checkbox-radio |
| 2009-controls-75 | A radio group has at least two and at most about five items; more than five, use a pop-up menu. | adopt | More than five: a select. | checkbox-radio, select |
| 2009-controls-76 | A radio button never initiates an action; it may change state such as enabling controls. | adopt | | checkbox-radio, form |
| 2009-controls-77 | Each radio button has a text label in sentence-style capitalization. | adopt | | checkbox-radio, writing |
| 2009-controls-78 | A radio set is never dynamic: contents and labels do not change with context. | adopt | | checkbox-radio |
| 2009-controls-79 | Radio and checkbox text in the font proportional to the control size. | adapt | Option labels use the body text style at both densities. | text-styles, checkbox-radio |
| 2009-controls-80 | Introductory label colon to control: 8 px (regular), 6 px (small), 5 px (mini). | adapt | Label to control gap --s2 (8 px); this system puts form labels above fields, so the colon is not used. | form, spacing |
| 2009-controls-81 | Stack radio buttons vertically to stress exclusivity; horizontal spacing by the longest label. | adopt | | checkbox-radio |
| 2009-controls-82 | Vertical radio spacing 6 px (regular, small), 5 px (mini). | adapt | Options stack with --s2 (8 px) gaps, each row at least 28 px high. | checkbox-radio, spacing |
| 2009-controls-83 | Align the introductory label's baseline with the first option's label. | adopt | When the label sits beside the group. | form, layout |
| 2009-controls-84 | A checkbox is one on-off state, action or value; checkboxes in a group are independent unless indentation shows dependency. | adopt | | checkbox-radio |
| 2009-controls-85 | A checkbox may enable or disable another control. | adopt | | checkbox-radio, form |
| 2009-controls-86 | Indent dependent checkboxes under the parent; they are unavailable until the parent is checked. | adopt | Indent by one icon width plus gap. | checkbox-radio, form |
| 2009-controls-87 | A checkbox label clearly implies two opposite states; if none fits, use two radio buttons. | adopt | | checkbox-radio, writing |
| 2009-controls-88 | Checkbox labels in sentence-style capitalization. | adopt | | writing |
| 2009-controls-89 | Show a dash in a checkbox whose selection mixes states. | adopt | Indeterminate state draws a dash. | checkbox-radio |
| 2009-controls-90 | Label above a checkbox group: 8 px to the first checkbox. | adopt | --s2. | form, spacing |
| 2009-controls-91 | Stacked checkbox spacing 8 px (regular, small), 7 px (mini). | adapt | --s2 gaps, rows at least 28 px. | checkbox-radio, spacing |
| 2009-controls-92 | A segmented control acts as radio buttons or checkboxes; a click acts immediately. | adopt | | tabs |
| 2009-controls-93 | Use a segmented control for a few closely related choices on a selected object, or to switch views; it is not attached to panes like tabs. | adopt | | tabs |
| 2009-controls-94 | Do not use a plus and minus segmented control for add and delete; use separate buttons. | adopt | Add and remove are separate icon buttons. | button, data-table |
| 2009-controls-95 | Segments hold icons or text, never both; text labels below icon segments are allowed. | adopt | | tabs |
| 2009-controls-96 | Segment text is a noun for a view or object. | adopt | | writing, tabs |
| 2009-controls-97 | Every segment has the same width. | adopt | | tabs |
| 2009-controls-98 | Segment icons 17 x 15, 14 x 13, 12 x 11 px by size. | adapt | Segment icons are 16 px (14 in compact). | icons |
| 2009-controls-99 | Imitate the clarity and simple lines of system images in custom icons. | adopt | | icons |
| 2009-controls-100 | A button with a menu shows a single downward arrow; its image shows the current choice or stays fixed as the title. | adapt | A menu trigger shows a trailing down indicator; a select shows its current value. | button, menu, select |
| 2009-controls-101 | Pop-up menu: press to open, drag to choose; chosen item flashes; moving out keeps the current value; exploring does not change it. | adapt | Click opens, click or Enter chooses, Escape closes without change; no flash. | select, menu |
| 2009-controls-102 | Pop-up menu for up to 12 mutually exclusive choices the user need not see all the time. | adopt | | select |
| 2009-controls-103 | Avoid submenus in a pop-up menu. | adopt | | select, menu |
| 2009-controls-104 | Do not use a pop-up menu for more than 12 items (use a list), for a changing item count, or for multiple selection. | adapt | Over 12 items, the select gains type-to-filter or becomes a list; multiple selection uses checkboxes. | select |
| 2009-controls-105 | Pop-up menu label to the left, sentence-style capitalization. | adapt | Label above the select in forms; sentence case. | form, select |
| 2009-controls-106 | Pop-up menu shows a double-arrow indicator. | adapt | The select shows a single down indicator icon. | select, icons |
| 2009-controls-107 | Pop-up items are nouns or adjectives, never commands; commands go in a pull-down menu. | adopt | Select holds values; menu holds commands. | select, menu |
| 2009-controls-108 | Pop-up item labels in title-style capitalization. | leave | superseded by the current HIG: reference/apple-foundations/writing.md; sentence case. | writing |
| 2009-controls-109 | An open pop-up shows a checkmark beside the current value. | adopt | | select |
| 2009-controls-110 | A command that changes the pop-up's own list goes at the bottom, below a separator. | adopt | | select, menu |
| 2009-controls-111 | Pop-up width fits the longest item; stacked pop-ups share one width. | adopt | Fields in a form column share one width. | select, form |
| 2009-controls-112 | Pop-up text 9 / 7 / 5 px from the left edge and from the arrows; introductory label in emphasised font. | adapt | Select padding from the size tokens; labels use the label style, not bold body. | select, text-styles |
| 2009-controls-113 | Stacked pop-ups at least 10 / 8 / 6 px apart. | adapt | Form fields stack with the form's field gap. | form, spacing |
| 2009-controls-114 | An Action menu gives a visible shortcut to a handful of commands in place of a hidden contextual menu. | adopt | A "More" icon button opens a menu. | menu, button |
| 2009-controls-115 | Put an Action menu in the toolbar or at the bottom of a list or source list, nowhere else in the body. | adapt | More-menus sit in the top bar, page header or a view's header row, or at the end of a table row. | menu, data-table, page-header |
| 2009-controls-116 | An Action menu shows only the system Action icon and a down arrow. | adapt | Use the set's "more" icon; no extra indicator needed. | icons, menu |
| 2009-controls-117 | Every Action menu item is also available as a menu command; do not show shortcuts in it. | adopt | Same as context menus. | menu |
| 2009-controls-118 | An Action menu needs no label, except in a toolbar. | adapt | It still needs an accessible name and tooltip. | accessibility, tooltip |
| 2009-controls-119 | A combo box is a text field with a list: likely choices plus free typing. | adopt | Combobox variant of the select. | select, text-field |
| 2009-controls-120 | Typing matching characters highlights the item when the list opens. | adopt | | select |
| 2009-controls-121 | User-typed items are not added to the permanent list. | adopt | | select |
| 2009-controls-122 | The list is as wide as the field plus arrow and has a drop shadow. | adapt | Popover width matches the field; shadow from the raised elevation level. | select, elevation |
| 2009-controls-123 | Choosing an item replaces the field text and closes the list; Up and Down Arrow move; Space, Enter or Return accepts; a click outside closes. | adapt | Up and Down move, Enter accepts, Escape or a click outside closes; Space types a space. | select, accessibility |
| 2009-controls-124 | A combo box allows one selection only. | adopt | | select |
| 2009-controls-125 | Combo box starts closed; a default selection hints at the choices; give it a label. | adopt | | select, form |
| 2009-controls-126 | The list never extends past the field's right edge; long items truncate. | adapt | Long items truncate with an ellipsis and show in full in a tooltip. | select |
| 2009-controls-127 | Stacked combo boxes at least 12 / 10 / 8 px apart. | adapt | Form field gap. | form, spacing |
| 2009-controls-128 | A path control shows an item's location in a non-technical way and lets users go back along it. | adapt | Breadcrumbs in the page header. | page-header |
| 2009-controls-129 | A too-long path hides the middle folders, keeping the first and last. | adopt | Breadcrumbs collapse the middle into a menu. | page-header |
| 2009-controls-130 | A path pop-up lists every location and a Choose item. | leave | outside the desktop-only scope; tied to the Finder's Open dialog. | page-header |
| 2009-controls-131 | Color well shows the current colour and opens the Colors window. | leave | outside the desktop-only scope; the system's apps have no colour-picker control. | form |
| 2009-controls-132 | Image well is a drag-and-drop target for a picture; never a substitute for a button. | adopt | Image drop zone in forms. | form, images |
| 2009-controls-133 | If an image well can be cleared, support the Edit menu commands and the Clipboard. | adapt | A drop zone supports paste and a remove action. | form, images |
| 2009-controls-134 | Date picker: a text field with stepper for specific values when space is tight; a calendar for browsing days. | adapt | Date field accepts typed dates and opens a calendar popover. | text-field, form |
| 2009-controls-135 | Date fields adjust per part by arrows or by typing into the selected part. | adopt | Up and Down change the focused part. | text-field |
| 2009-controls-136 | Clock face for choosing time by dragging hands. | leave | superseded by the current HIG: reference/apple-foundations/entering-data.md; time is typed or chosen from a list. | form |
| 2009-controls-137 | A command pop-down menu inside a window lists commands that affect that window; use only in shared windows. | adapt | A menu button in a view's header for commands on that view. | menu |
| 2009-controls-138 | Command pop-down: 3 to 12 commands, not necessarily exclusive; always shows its fixed title; may show checkmarks. | adopt | | menu |
| 2009-controls-139 | A slider gives live feedback while dragging. | adopt | | form |
| 2009-controls-140 | Choose linear or circular, horizontal or vertical, from the user's mental model. | adapt | Horizontal linear sliders only. | form |
| 2009-controls-141 | Circular sliders. | leave | Dawid's rule: no pills or fully rounded shapes; a round control. | shape |
| 2009-controls-142 | Show tick marks when the scale or specific values matter; omit them otherwise. | adopt | | form |
| 2009-controls-143 | Directional thumb with tick marks, round thumb without. | leave | Dawid's rule: no pills or fully rounded shapes; round and pointed thumbs; the thumb is a cut rectangle. | shape |
| 2009-controls-144 | Label at least the first and last ticks; label inner ticks when intervals are unequal; give the slider an introductory label. | adopt | | form, writing |
| 2009-controls-145 | Slider heights and diameters by size (19, 15, 14, 12, 11, 10 px and so on). | adapt | Slider row takes the density's row height; track and thumb from size tokens. | form, layout |
| 2009-controls-146 | Slider range labels in label font, 9-point for mini. | adapt | Caption text style. | text-styles |
| 2009-controls-147 | At least 12 / 10 / 8 px between sliders. | adapt | Form field gap. | form, spacing |
| 2009-controls-148 | A stepper sits beside a text field that shows the value; 2 px gap (1 px mini). | adapt | Number field with step buttons attached, square where they meet. | text-field, shape |
| 2009-controls-149 | Placard at the window bottom for page number or zoom, 15 px high; no other commands in it. | adapt | View controls such as zoom sit in a view's footer or header row; other commands go in a menu. | data-table, chart |
