---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: NeXTSTEP User Interface Guidelines: Chapter 7: Controls
document: nextstep-1993
chapters:
  - "Chapter 7: Controls"
source: https://aresluna.org/ui-style-guides/NeXT/NeXTSTEP%20User%20Interface%20Guidelines%20(1993).pdf
pages: PDF pages 147-170 (printed pages 133-156)
read: in full
---

# Chapter 7: Controls (NeXTSTEP 1993)

## What it covers
Controls are the graphical objects users operate with keyboard and mouse to instruct an application. The chapter gives the standard controls and the principles for custom ones, then covers buttons (how they work, pop-up and pull-down lists, result, label, appearance during a click, link buttons, stop buttons), text fields, sliders, colour wells, scrollers, browsers and selection lists, and how to choose the appropriate control. The slice marks the start of the chapter on the page it labels PDF 147 and the start of Chapter 8 on the page it labels PDF 171; the content below is the whole of Chapter 7.

## Principles
- Controls are patterned on familiar real-world devices (switches, knobs, forms, gauges) and perform analogous functions.
- Every control responds visually to direct manipulation (a dial turns, a button pushes in or highlights, a slider knob slides) and then causes the application to do something. How a control looks and reacts belongs to the control; what it causes belongs to the application.
- Custom controls must give immediate feedback that an action has taken, without depending on a reaction elsewhere in the application.
- Every control has a distinctive appearance and behaviour; do not make controls so similar to the canonical ones that users confuse them.
- A control's behaviour should be apparent from its appearance, so users can recognise it and operate it almost instinctively.
- Controls that show state show and set state only; they do not start actions.
- Menu commands are never used to show state.

## Rules and values
### Controls (chapter opening)
- Controls are graphical objects the user manipulates to give instructions to an application: switches, knobs, forms, gauges.
- The standard controls: buttons, menu commands, text fields, sliders, colour wells, scrollers, browsers and selection lists. Each gets its own section; menu commands were covered in Chapter 6.
- Custom controls are easy to build with the Application Kit but must follow the three design principles above.

### Buttons
- Buttons are the primary controls for setting a state or starting an action. They are used for title bar controls (miniaturize and close), for Cancel and the other choices that dismiss attention panels, and wherever a basic control device is needed.
- Standard types (Figure): action buttons; standard radio buttons (a group with a title such as Animation: None, Slow, Medium, Fast); graphical radio buttons (a titled strip such as Background Gray); a link button; a switch (for example Resizable Shelf); a button controlling a pop-up list (Units: Inches); a button controlling a pull-down list (Action); and miscellaneous action buttons (Find, Cancel, Create).

### How Buttons Work
- Two kinds from the Application Kit: one-state (action) buttons and two-state buttons.
- An action button performs a single task, such as scrolling forward or starting a search.
- A two-state button sets one characteristic on or off, such as restricting a search to whole words. Standard two-state buttons are switches and radio buttons.
- Some buttons bring up lists.
- All buttons respond to a click. Some also respond to being pressed.
- A pressed-type button sends its instruction as soon as the mouse button goes down and typically repeats it at regular intervals while the mouse button is held and the cursor stays over it, for a continuous action. Dragging away and back stops and restarts it.
- A click-only button sends its instruction when the mouse button is released with the cursor over the button.
- Either way, a button changes its appearance as soon as the mouse button goes down, keeps that appearance while it is under the cursor and the button is held, and after release keeps it long enough for the instruction to run (usually momentary, so users notice the change as the click ends).

### Buttons that Bring Up Lists
- Two kinds: pop-up lists and pull-down lists. A list is a window that appears when the user presses a button; the user drags through it to choose an option or action. It stays only while the mouse button is held. They look alike but have very different roles.

### Pop-Up Lists
- Used in place of a series of radio buttons; they save space and avoid overcrowding.
- The controlling button has a special symbol; its label before the symbol shows the current selection and changes when the user chooses a new item.
- Pressing pops the list up so the item matching the button label sits on top of the button. The list stays only while the button is held; on release after dragging to another item, the label changes to that item.
- Figure: a Units pop-up showing Inches, Centimeters, Points, Picas in four stages.

### Pull-Down Lists
- Similar to pop-up lists but used to perform actions rather than set a state; somewhat like menus.
- The controlling button's label never changes and carries a different symbol.
- Figure: an Action pull-down with Send Back, Discard, Keep (k).

### Implementing Buttons
- Decide: the result of clicking; the image or label (or both); how the appearance changes during a click.
- First make sure a button is the best control (see "Choosing the Appropriate Control").

### Choosing the Button's Result
- A one-state button does not change the action it performs. Do not switch between, for example, Erase and Restore by state; provide a different button for each action and disable the inoperable ones, so users can click in the accustomed place safely.
- Exception: buttons for time-consuming actions may have a stop state.
- One-state buttons are generally labelled with a verb or verb phrase (Find); occasionally with only a graphic (the arrowhead of a scroll button).
- Two-state buttons never perform actions, though the characteristic they affect may change what is shown. A radio button that sets a graph's type may cause a redraw; it must not create a second graph of the new type.
- Ideally the visible consequences of a two-state click show immediately. If that is impractical (slow or hard to reverse), wait for a separate button such as Redraw Graph.
- Whether or not the characteristic changes at once, the button's own appearance always changes immediately.
- Buttons with more than two states are not recommended; their result is hard to convey.

### Choosing the Button's Image or Label
- A label states, in succinct shorthand, the action the button causes.
- Even when a button labels a state (AM or PM), users read it as the state that will be set by clicking, that is, as an action. "On" reads as "Press to turn on", not "This is on".
- Use images and highlighting to show current state and keep the label as a brief statement of what the button does. A button that labels a state is used only where what it labels is clearly visible; AM/PM buttons work beside a digital time but not alone.
- The button must clearly look like an action button or a two-state button: no two-state button without clear two states, no action button that does not look like one.
- Always dim the label (gray text) when pushing the button would have no effect. A dimmed button is completely disabled: it does not highlight, push in or change in any way when pressed.
- Capitalise button labels like menu commands: first and last words and major words between begin with capitals.
- Buttons that always bring up a panel (unless a warning panel) end in three dots (...).
- When an action button can be chosen with Return, it contains the Return symbol to the right of its label. When Return will not choose it (for example the window is not key), the Return symbol disappears, to avoid confusion over whether Return works.
- Figure 7.x: a "Nonexistent path" panel, "The path /me/Misc does not exist, create it?" with Cancel and Create; at left Create has the Return symbol, at right (panel not key) it does not.
- Programming note: Application Kit panels, and attention panels made by NXRunAlertPanel() and related functions, remove the Return symbol automatically when not key. Other panels must add and remove it in windowDidResignKey: and windowDidBecomeKey:.

### Changing the Button's Appearance during a Click
- During a click or press the appearance changes in one of three ways: it highlights; it highlights and appears pushed in; it changes its image. Highlighting can be automatic or by a custom "highlighted" image.
- Buttons normally both push in and highlight. Buttons right next to each other (scroll buttons, graphical radio buttons) do not push in, since with no space around the bezelled edges they look less three-dimensional.
- A button that only pushes in without highlighting is possible but not recommended; it is hard to see.
- Figure: an action button Add, before, during, and after clicking; the small scroll button in the bottom row does not push in, because it is small and touches another scroll button.
- Figure: two-state buttons Hold, Bold (a switch), AM/PM through before, during first click, after first click, during second click, after second click; the graphical radio button in the bottom row does not push in because it abuts the others.
- Principles from the figure: a button must change its appearance as soon as the mouse goes down; its appearance during a click reflects what is about to happen; buttons that show a state show the new state both during and after the click.

### Implementing Pop-Up and Pull-Down Lists
- Every pop-up list needs a title, usually a titled box around its button (for example a box titled Units).
- A pull-down list's label never changes, so it needs no titled box.
- The open list must not blend with nearby objects. If an item pops up beside a label, users may read them together. The open list must not hide objects that help users understand its contents.
- Programming note: when an item in a pop-up or pull-down list opens an attention panel, the list stays up until the panel is dismissed, and lists are in a higher tier than attention panels, so they can cover the panel. Dismiss the list first, for example by having the item schedule the panel 1 millisecond later with perform:with:afterDelay:cancelPrevious:.

### Implementing Link Buttons
- Link buttons are usually created by the user, often in custom content areas, so they need extra application support.
- Clicking a link button highlights it briefly and brings up the document holding the linked information. An unmodified click never selects the link button.
- Shift-clicking a link button selects it.
- If the user presses on a link button and drags away without releasing, it loses its highlight; dragging back over it with the button still down highlights it again.

### Implementing Stop Buttons
- If an action might take a while, the user can cancel it by holding Command and pressing period (.) (see Chapter 3).
- A button for a time-consuming action may also have a stop state to show the user it can be interrupted.
- Appearance stages (Figure, with Find): before clicking, "Find"; during first click, highlighted; after first click, the label becomes "STOP"; during second click, the stop button is highlighted; after the action is finished or cancelled, back to "Find".
- The action starts when the user completes the first click (releases the mouse), and stops when the user finishes clicking the stop button.

### Text Fields
- A text field is a slot for a single line of data, such as a file name, part number or address. The text is editable and selectable.
- Data is entered only when the user types Return or clicks a button associated with the field.
- If the entry is longer than the field, it scrolls so the insertion point stays visible.
- A text field has a white background and a bezelled border that makes it look inset. A temporarily disabled field's text turns gray (like a button label); the background does not change.
- A field that is usually not edited or selected but can be (such as a file icon name in the Workspace Manager File Viewer) has gray background and no bezelled border. When the user selects the text, the field's background turns white and the selected text's background is light gray.
- Text fields can be titled and grouped into a form. Figure: Name, Street, City, State, Zip Code.
- With more than one field in a window, Tab moves the selection to the next field in the series (Name to Street to City, ...); Shift-Tab moves to the previous field.
- When the user presses Return after typing in a field, the field usually makes something happen (enter and process data, start a search for the string, save a document under the typed name); what happens is up to the application.
- To show users what to expect, include a button equivalent to Return whose label states what Return will do. Return is a shortcut for the button's action.
- Figure: the Print panel; the user starts printing by pressing Print or by pressing Return in any of three text fields; on Return, the Print button pushes in and highlights as if pressed.
- If the Return action is repeatable, Return may select all the text in the field so it is easy to replace.
- When a text field is part of a form, Return might do nothing of its own but act like Tab, moving to the next field. A button or other control is required to enter data typed into the form.
- Text fields generally accept unrestricted data. Sometimes data must be of a type: unsigned or signed integers; unsigned or signed floating-point numbers; dates.
- If the entry is not acceptable, all the text in the field is selected and highlighted so the user can correct it and try again.

### Sliders
- A slider sets a value. It has a vertical or horizontal bar and a knob that moves along it. The knob's position shows the current value.
- The user moves the knob by pressing the mouse anywhere on the bar, even on the part under the knob; the knob jumps to the cursor. Releasing fixes it there; the user can also keep dragging.
- A slider can set values on a continuous scale (between a maximum and minimum) or at discrete intervals. For discrete values, the knob jumps to the nearest permitted value when the mouse is released.
- Pressing Alternate while dragging should set values in precise, smaller discrete increments than unmodified dragging.
- The user must always be able to detect a direct effect of moving the knob, usually in a text field or label beside the slider. Figure: "Characters" slider with the value 75.
- Programming note: the application specifies the increment for Alternate-dragging; otherwise Alternate-dragging acts like normal dragging.

### Color Wells
- Colour wells let the user choose a colour. They are powerful but inherently indirect, so use them only when necessary.
- They let the user choose many colours from the Colors panel at once, one per aspect of an object's colour. Figure: Fill and Line wells.
- The Colors panel is brought up by the Colors command and also appears whenever the user selects a colour well's border.
- Alternatives: when the acceptable colours are few, graphical radio buttons; when a wide range is needed, the Colors panel alone (select the object, choose the colour in the panel). A custom control is fine if more appropriate.
- To set a well's colour, the user drags a colour from the Colors panel or from another well, or selects the well's border so the well takes every new colour chosen in the Colors panel. Because users may not realise a border is selected, this can confuse; deselect the border whenever the user is unlikely to want to change the colour, for example when the window is miniaturised.
- When an object is selected, each visible well shows the object's associated colour (a white box with a red border: Fill well white, Line well red).
- A change in a well is reflected in the selected object immediately (dragging green into the Line well turns the outline green).
- Whether a well's border is selected has no effect on whether the well affects the selected object.

### Scrollers
- Scrollers control what is displayed within a window, panel, or rectangular part of one, when the material is larger than the opening. Figure: a scrollable document, its opening and the two scrollers.

### How Scrollers Work
- A scroller has three parts: a bar, a knob, and an optional set of scroll buttons. A vertical scroller scrolls up and down; a horizontal one side to side.
- If scrollers are provided but the material fits (perhaps temporarily), the knob and scroll buttons disappear and the scroller is a plain gray strip, showing the material will be scrollable if it grows.

### The Knob and Bar
- The bar represents the entire scrollable area. The knob represents the visible part. Knob height relative to bar height (vertical) or width (horizontal) shows how much is visible. The knob shrinks as material is added and grows as it is deleted, but never becomes smaller than a square.
- The knob moves four ways:
  - Dragging it; the display follows as it moves.
  - Clicking in the bar outside the knob; the knob jumps to the click and the display adjusts. If the user does not release at once, the knob can be dragged on, so one action picks the general part and then fine-tunes.
  - Clicking or pressing the scroll buttons; the arrows point in the direction the knob moves.
  - Extending a selection outside the opening, which scrolls unseen parts into view.

### The Scroll Buttons
- Scroll buttons are for more precise scrolling than moving the knob.
- Clicking a vertical scroll button scrolls one line of text; pressing scrolls repeatedly, line after line. Horizontal buttons scroll a small fixed amount sideways.
- The two buttons of a scroller are a related pair: dragging from one to the other with the mouse down acts as if each were pressed. Sliding from one scroller's buttons to the other scroller's is not possible.
- With Alternate held, the scroll buttons scroll one viewful at a time. Normally when scrolling down, the bottom line (or two) reappears at the top of the opening; when scrolling toward the beginning, the top line (or two) reappears at the bottom. This gives overlapping context and shows nothing was skipped.
- Scroll buttons sometimes appear alone, without bar and knob. Then the arrow on a button must be dimmed when the button will not work.
- Programming note: Interface Builder adds scrollers; the Application Kit handles all behaviour including Alternate-click for a large amount and Alternate-drag for a tiny amount. You may adjust how far a click scrolls (for graphics too, a distance comparable to one line of text) and optimise drawing speed.

### Automatic Scrolling
- If the user starts a selection in the visible part and drags outside the opening, the document scrolls continuously to bring more of the selection into view until the mouse is released. The farther the drag outside, the greater each repeated change. As it scrolls, the knob follows.

### Fine-Tuning Mode
- In large documents, small knob moves produce sweeping display changes. With Alternate held while dragging the knob, the knob and display move only slightly for large mouse movements. The knob moves in the dragged direction but does not stay with the cursor; it keeps reflecting the displayed position.
- After Alternate is released, any further drag makes the knob jump to the cursor.

### Implementing Scrollers
- Material taller than its opening gets a vertical scroller; wider gets a horizontal scroller.
- Writing note: the knob moves the opening over the document, but visually the document moves, so the knob and the display move in opposite directions. The interface and documentation should describe adjusting the portion visible rather than moving the document to make it visible.
- The scroll buttons of both scrollers sit in the lower left corner where the scrollers meet, so users move easily from one set to the other.
- Controls that determine how a scrollable document is viewed can sit within the area normally occupied by the scrollers (below and to the left of the document). Other controls do not belong there.
- Controls allowed in the scroller area:
  - An editable text field showing the current page number, at the far right of the horizontal scroller.
  - A pop-up list to scale the display, in the horizontal scroller area.
  - A pop-up list for the viewing mode (for example preview versus drawing mode), placed like the zoom pop-up but in the vertical scroller area.
  - Page scroll buttons (page to page or by viewfuls), grouped next to the line scroll buttons in the lower left corner. No Application Kit support exists, so the arrangement is not specified.

### Browsers and Selection Lists
- Both let the user select one or more names in a list. Figure: a three-column browser (Proposals; Advertisements; Local, National) and a selection list.
- A browser shows hierarchical text data: files and folders; cities, counties, states; a company's management structure.
- A selection list looks like a single-level browser; it usually has scrollers but need not.
- Selection follows Chapter 3. Besides clicking, either may have an associated text field to select by typing (the Save panel's text field helps pick files in its browser).
- If double-clicking an item does anything, it must do what Return does: the action of the button marked with the Return symbol.

### Choosing the Appropriate Control
- Scrollers are used only when material is shown in an area that might be too small.
- Sliders are used to graphically set a value in a bounded range (colours, numbers, sound levels).
- Text fields are used whenever it is impossible or impractical to list all possible values.
- Colour wells are used only with the Colors panel and only where complex colour characteristics are needed.
- Browsers are used only for hierarchical data.
- Buttons and selection lists are flexible.

### Controls that Start Actions
- Start actions with a menu command or a button. A menu command may be duplicated in a button.
- A text field can start an action on Return, but always has a button nearby that appears to be clicked when Return is pressed.
- If an action is unimportant and a button takes too much space, and it is not suited to a menu command, make it an item in a pull-down list.
- Figure: printing as a menu command (Print..., p, in the main menu), as a button (Print...), and as a pull-down list item (Options: Print..., Mail...). It normally appears as a menu command.

### Controls that Show State
- Pop-up lists, selection lists and two-state buttons show state. Menu commands never show state.
- Options in a group have either a one-of-many relationship (exactly one always selected) or an unrestricted relationship (any number, including none). A third relationship (none or one) is currently possible only in selection lists.
- State controls only show and set state, not start actions. Double-clicking an item in a selection list may cause an action, but it is a shortcut for selecting and clicking a button. Visible consequences of setting state are only immediate feedback, not a full action such as creating another document in the new format.

### Displaying a Single Option
- A lone option uses a switch (preferred; Figure: "Use Voice Alerts") or a graphical two-state button, if it is very clear that it has two states.

### Displaying a Group with an Unrestricted Relationship
- Use a group of switches, a group of graphical two-state buttons that do not look like graphical radio buttons, or a selection list. Figure: Controls group (Miniaturize, Close, Resize Bar) as switches, as two-state buttons with space between them, and as a selection list.
- Switches and graphical two-state buttons are preferred; selection lists are less attractive and give no clue how many selections are allowed. Take care that two-state buttons do not look like graphical radio buttons.
- Use a selection list when space is tight or the list of choices can grow or shrink.

### Displaying a Group with a One-of-Many Relationship
- Controls: a group of radio buttons (standard or graphical); a pop-up list; a selection list.
- Figure: the same Background setting as graphical radio buttons, standard radio buttons (Black, Dark Gray, Light Gray, White), a pop-up list and a selection list. For this inherently graphical choice with few values, graphical radio buttons are best, then standard radio buttons, a pop-up marginally acceptable, a selection list least appropriate.
- In general use radio buttons unless there is a reason not to; then a pop-up list; a selection list last, because it is less obvious that exactly one item must always be selected.
- Considerations:
  - Frequent use: radio buttons, which are easier to operate and more accessible.
  - Text does not describe the choices well: graphical radio buttons.
  - Limited space, or the window looks too complex: pop-up list.
  - The list of choices can grow or shrink: pop-up list or selection list.
  - The list can grow larger than the screen: a selection list with a scroller.
  - The user must see more than one choice on screen to understand them: avoid a pop-up list.
  - The control usually sits at the screen edge: consider avoiding a pop-up list; a long list near the edge shifts so it fits, which can move a different selection under the cursor and let users change the selection by accident while only looking.
  - Many ordinary text buttons are in the panel: a pop-up list may fit in better graphically.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| nx93-07-01 | Controls are patterned on real-world devices and react visibly to direct manipulation | adopt | Every control has hover, pressed, focus and disabled states | interaction, button |
| nx93-07-02 | A custom control gives immediate feedback of its own that an action has taken, without relying on a reaction elsewhere | adopt | Pressed and changed states show on the control itself | interaction, button |
| nx93-07-03 | A custom control has a distinctive appearance and behaviour and is not confused with a standard one | adopt | New controls differ from the standard set in shape and role | interaction |
| nx93-07-04 | A control's behaviour is apparent from its appearance | adopt | Affordance is visible without a hint | interaction, principles |
| nx93-07-05 | The standard controls are buttons, menu commands, text fields, sliders, colour wells, scrollers, browsers and selection lists | adapt | Button, menu, text-field, checkbox-radio, select, switch, tabs; slider and scroller via native range and scroll | button, menu, text-field, checkbox-radio, select, switch |
| nx93-07-06 | Buttons set a state or start an action, and are used for dismissing choices in panels | adopt | Buttons start actions; state goes on switches and radios | button |
| nx93-07-07 | One-state action buttons and two-state buttons are distinct kinds | adopt | Button versus switch, checkbox, radio | button, switch, checkbox-radio |
| nx93-07-08 | A press-and-hold button sends its instruction on press and repeats while held; dragging off stops, dragging back restarts | adapt | Stepper and scroll-arrow buttons repeat while held, using pointer capture | button, interaction |
| nx93-07-09 | A click-only button fires on release with the pointer over the button | adopt | Fire on pointer-up inside the button; moving off cancels | button, interaction |
| nx93-07-10 | A button changes its look as soon as the mouse goes down and keeps it until the instruction has run | adopt | Pressed state on pointer-down, kept for the action's duration | button, interaction |
| nx93-07-11 | A pop-up list replaces a series of radio buttons, and its button label shows the current selection | adopt | The select shows the chosen value | select |
| nx93-07-12 | The pop-up list opens with the current item over the button, only while the mouse is held, and changes the label on release | adapt | The list opens on click and stays until a choice or Escape; the current item is marked; it opens below the field, not over it | select, menu |
| nx93-07-13 | A pull-down list performs actions and its button label never changes | adopt | A menu button with a fixed label opens a list of actions | menu, button |
| nx93-07-14 | Pop-up and pull-down lists carry different marker symbols | adapt | Select shows an icon; menu button shows a different icon; both with a word label, not a chevron expander | select, menu, icons |
| nx93-07-15 | Before using a button, check it is the best control | adopt | Choose by the control-choice rules below | interaction |
| nx93-07-16 | A one-state button does not change its action with state; provide one button per action and disable the unavailable ones | adopt | Buttons keep their meaning; disable instead of swapping | button |
| nx93-07-17 | A time-consuming action's button may have a stop state | adopt | A start button turns into a stop button while running | button, progress |
| nx93-07-18 | One-state buttons are labelled with a verb or verb phrase, or a graphic for scroll buttons | adopt | Verb labels; icon-only only for familiar glyphs | button, writing |
| nx93-07-19 | Two-state buttons never perform actions; their visible consequences are only feedback | adopt | Switches and radios change a setting, not run a task | switch, checkbox-radio |
| nx93-07-20 | If a two-state change is slow or hard to reverse, wait for an explicit apply button; the button itself still changes at once | adopt | Apply button for slow settings; control state updates at once | form, switch |
| nx93-07-21 | Buttons with more than two states are not recommended | adopt | Two states only; use a segmented choice for more | button, tabs |
| nx93-07-22 | A button label states the action, because users read a state label as an action | adopt | Label says what happens on click | button, writing |
| nx93-07-23 | Show current state with images and highlighting, not with the label | adopt | State via fill, icon and word, never the label text alone | button, status-label |
| nx93-07-24 | A state-labelled button (AM/PM) is used only where what it labels is clearly visible | adopt | Only beside the value it toggles | button |
| nx93-07-25 | A button clearly looks like an action button or a two-state button, not ambiguous | adopt | Distinct shapes: filled button, switch track, radio dot | button, switch |
| nx93-07-26 | Dim the label of a button that would have no effect; a disabled button does not respond at all | adapt | Disabled text and border tokens, no hover or pressed state, not focusable; contrast remains legible | button, accessibility |
| nx93-07-27 | Button labels use title-style capitals | adapt | Sentence case per the writing page | button, writing |
| nx93-07-28 | A button that always opens a panel ends with three dots, unless the panel is a warning | adapt | Ellipsis character, as in the menu rule | button, writing |
| nx93-07-29 | A Return-operable button shows the Return symbol, and the symbol disappears when Return would not work | adapt | The primary button is the accent fill; it shows the Enter hint only while the dialog has focus | button, popover-dialog |
| nx93-07-30 | A button's appearance during a click is highlight, highlight plus push-in, or image change | adapt | Pressed state through the state-layer token; no 3D push-in | button, elevation |
| nx93-07-31 | Adjacent buttons (scroll buttons, graphical radios) do not push in | leave | outside the desktop-only scope: the rule exists only to keep bezelled 3D edges looking three-dimensional; this system has no bezels | - |
| nx93-07-32 | A push-in only with no highlight is not recommended because it is hard to see | adopt | Pressed state must be visible, with a colour change | button, accessibility |
| nx93-07-33 | A button's look during a click reflects what is about to happen; state buttons show the new state during and after | adopt | Pressed shows the result to come | button, switch |
| nx93-07-34 | Each pop-up list has a title, usually a titled box around the button | adapt | A visible field label above the select; no titled box | select, form |
| nx93-07-35 | A pull-down list needs no title since its label never changes | adopt | The menu button's fixed label serves | menu, button |
| nx93-07-36 | An open list does not blend with nearby objects and does not hide objects that explain it | adopt | Opened lists use the menu elevation and do not cover their own label | select, menu, elevation |
| nx93-07-37 | A list item that opens an attention panel dismisses the list first so the list does not cover the panel | adopt | Close the menu before showing a modal dialog | menu, popover-dialog |
| nx93-07-38 | A link button highlights briefly on click and opens the linked document; an unmodified click never selects it | adapt | Links open on click; selecting is a different mode | link |
| nx93-07-39 | Shift-click selects a link button; dragging off loses the highlight and dragging back regains it | adapt | Shift-click selects a link in an editor; press-and-drag-off cancels, as with every button | link, interaction |
| nx93-07-40 | A long-running action can be cancelled with Command-period | adapt | Escape cancels, as does Ctrl-period; a stop button shows while running | button, interaction |
| nx93-07-41 | The stop-button stages: Find, highlighted, STOP, highlighted, back to Find; the action starts on the first click's release and stops on the second | adopt | Same sequence | button, progress |
| nx93-07-42 | A text field holds one line, editable and selectable, and scrolls to keep the insertion point visible | adopt | Single-line input scrolls horizontally | text-field |
| nx93-07-43 | Data is entered only on Return or an associated button | adapt | Entry commits on Enter or on a button; blur may also commit where the field is a filter | text-field, form |
| nx93-07-44 | A text field has a white background and a bezelled inset border | adapt | White field fill with a 1 px border token; no bezel | text-field, surface |
| nx93-07-45 | A disabled text field's text turns gray and the background does not change | adopt | Disabled text token only | text-field |
| nx93-07-46 | A rarely edited text (a file icon's name) shows gray background, no border, and turns white when selected | adapt | Read-only field with a subdued fill and no border; edit mode shows the normal field | text-field |
| nx93-07-47 | Text fields may be titled and grouped into a form | adopt | Labelled fields in a form | form, text-field |
| nx93-07-48 | Tab moves to the next field in series and Shift-Tab to the previous | adopt | Native tab order | text-field, accessibility |
| nx93-07-49 | Return in a field starts an action defined by the application | adopt | Enter submits the form or runs the field's action | text-field, form |
| nx93-07-50 | Include a button that is equivalent to Return and states what Return does; Return pushes that button in and highlights it | adapt | A visible submit button; Enter triggers it with its pressed state | text-field, button |
| nx93-07-51 | If the Return action is repeatable, Return selects all the text in the field | adopt | Select the field contents after a repeatable submit | text-field |
| nx93-07-52 | In a form, Return may act like Tab; a button or control enters the data | adapt | Enter submits only in a dialog or search field; in long forms it does not move focus, since it would surprise users | form, text-field |
| nx93-07-53 | Restricted text fields accept integers, floating-point numbers, or dates | adopt | Numeric and date fields constrain input; Apple 2014 prefers disallowing invalid input to validating after keystrokes | text-field, form |
| nx93-07-54 | An unacceptable entry is selected and highlighted entirely so the user can correct it | adapt | Mark the field invalid with an icon, a word and the error colour, and keep the text selectable | text-field, inline-message |
| nx93-07-55 | A slider has a bar and a knob; position shows the value | adopt | Range input with track and thumb | form |
| nx93-07-56 | Pressing anywhere on the bar jumps the knob there; the user can then drag | adopt | Track click jumps; thumb drag continues | form |
| nx93-07-57 | A slider sets continuous or discrete values; the knob snaps to the nearest permitted value on release | adopt | Step snapping | form |
| nx93-07-58 | Alternate-dragging sets smaller increments | adapt | Shift-drag or arrow keys for fine steps, with a defined step size | form, accessibility |
| nx93-07-59 | The user can always see the effect of the slider's value, usually in a text field or label beside it | adopt | Value readout beside every slider | form, text-field |
| nx93-07-60 | Colour wells are used only when necessary; alternatives are a few graphical radios or the Colors panel alone | adapt | A swatch that opens a colour picker; a small swatch set when the colours are few | form, colour |
| nx93-07-61 | A colour well takes a colour by drag, by drag from another well, or by selecting its border to follow the Colors panel | adapt | Choose in the picker, or paste a hex value; no selected-border mode | form |
| nx93-07-62 | Deselect a well's border when the user is unlikely to change the colour | leave | outside the desktop-only scope: the selected-border mode does not exist in this system | - |
| nx93-07-63 | A visible well shows the colour of the selected object; changing the well changes the object at once | adopt | Swatches reflect and update the selection | form, panel |
| nx93-07-64 | Scrollers are used only where material may not fit its area | adopt | Scroll only on overflow | layout |
| nx93-07-65 | A scroller has a bar, a knob and optional scroll buttons; with material that fits, the knob and buttons vanish leaving a gray strip | adapt | Native overlay scrollbars shown only on overflow; no empty strip | layout |
| nx93-07-66 | The knob size shows the visible fraction of the material and never shrinks below a square | adopt | Thumb length proportional with a minimum length | layout |
| nx93-07-67 | The knob moves by dragging, clicking in the bar (jump then drag), the scroll buttons, or by extending a selection outside the opening | adopt | Native scroll behaviours | layout, interaction |
| nx93-07-68 | Clicking a vertical scroll button scrolls one line; pressing repeats; Alternate scrolls a viewful with a line or two of overlap | adopt | Arrow scroll one line; Page Up and Page Down scroll a view with overlap | layout, interaction |
| nx93-07-69 | The two scroll buttons of a scroller are a pair; dragging between them acts as if each were pressed | leave | outside the desktop-only scope: scroll-arrow buttons are not drawn in this system | - |
| nx93-07-70 | Lone scroll buttons dim their arrow when scrolling in that direction is not possible | adopt | Disabled arrows when at the end | layout, button |
| nx93-07-71 | A click scrolls a distance about one line of text, even for graphics | adopt | Line-sized scroll step | layout |
| nx93-07-72 | Dragging a selection outside the opening scrolls continuously, faster the farther out | adopt | Auto-scroll with speed proportional to distance | interaction, layout |
| nx93-07-73 | Fine-tuning mode: Alternate-drag moves the knob and display only slightly | leave | outside the desktop-only scope: modifier-driven scroller fine-tuning is not provided by browser scrollbars | - |
| nx93-07-74 | Material taller than its opening gets a vertical scroller; wider gets a horizontal one | adopt | Overflow in each axis scrolls in that axis | layout |
| nx93-07-75 | Describe scrolling as adjusting the visible portion, not moving the document | adopt | Copy refers to what is shown | writing |
| nx93-07-76 | Both scrollers' buttons sit in the lower left corner where the scrollers meet | leave | outside the desktop-only scope: this system has no scroll-arrow buttons | - |
| nx93-07-77 | Only view-controlling controls (page field, scale and mode pop-ups, page-scroll buttons) go in the scroller area | adapt | A status strip along the bottom of a scrolling pane holds page number, zoom and view mode, nothing else | layout, tool-page |
| nx93-07-78 | A browser shows hierarchical text data in columns; a selection list is a single-level list | adapt | A column view only for deep hierarchy; a list for single-level; selection follows the row-selection rule | data-table, nav-item |
| nx93-07-79 | A browser or list may have a text field to select by typing | adopt | Type-ahead or filter field beside a list | text-field, data-table |
| nx93-07-80 | Double-clicking an item does what the Return-marked button does | adopt | Double-click equals the default action | data-table, interaction |
| nx93-07-81 | Sliders are for bounded ranges; text fields when values cannot be listed; colour wells only with the Colors panel for complex colour; browsers only for hierarchy | adopt | Control-choice rules | form |
| nx93-07-82 | Actions start from a menu command or a button; a menu command may be duplicated as a button | adopt | Command in the menu plus a button where the action is common | menu, button |
| nx93-07-83 | A text field that starts an action on Return always has a nearby button | adopt | Visible submit button | text-field, button |
| nx93-07-84 | An unimportant action with no room for a button goes into a pull-down list | adopt | Overflow menu for minor actions | menu |
| nx93-07-85 | Controls that show state (pop-up list, selection list, two-state button) only show and set state | adopt | State controls do not run tasks | switch, checkbox-radio, select |
| nx93-07-86 | Menu commands never show state | adapt | Apple says otherwise: reference/apple-desktop/2014-menus.md: a checkmark may mark an attribute currently in effect; prefer a panel or toolbar control for settings | menu, checkbox-radio |
| nx93-07-87 | Option groups are one-of-many, unrestricted, or (selection lists only) none-or-one | adopt | Radio group, checkbox group, and a list with optional selection | checkbox-radio |
| nx93-07-88 | Double-click in a selection list is a shortcut for select then click a button | adopt | Same | data-table, interaction |
| nx93-07-89 | Visible consequences of setting state are only immediate feedback, not a full action | adopt | A setting changes the view, it does not create something | form |
| nx93-07-90 | A single stand-alone option uses a switch, or a graphical two-state button that clearly has two states | adopt | Switch or checkbox | switch, checkbox-radio |
| nx93-07-91 | An unrestricted group uses switches, two-state buttons that do not look like radios, or a selection list; switches preferred | adopt | Checkbox group; list only for long or changing sets | checkbox-radio |
| nx93-07-92 | Use a selection list for an unrestricted group only when space is tight or choices grow and shrink | adopt | Same | checkbox-radio, data-table |
| nx93-07-93 | A one-of-many group uses radio buttons by default, then a pop-up list, and a selection list last | adopt | Radio, then select, then list | checkbox-radio, select |
| nx93-07-94 | Frequent use favours radio buttons because they are easier to operate | adopt | Frequent choices stay visible | checkbox-radio |
| nx93-07-95 | If text does not describe the choices well, use graphical radio buttons | adapt | Radio-like cards with an icon and a word | checkbox-radio, card |
| nx93-07-96 | Limited space or a complex window favours a pop-up list | adopt | Select | select |
| nx93-07-97 | A growing or shrinking set of choices favours a pop-up or selection list | adopt | Select or list | select |
| nx93-07-98 | A set larger than the screen uses a selection list with a scroller | adopt | Scrolling list | data-table |
| nx93-07-99 | Avoid a pop-up list when users must see several choices at once to understand them | adopt | Show the options inline | select, checkbox-radio |
| nx93-07-100 | Avoid a pop-up list at the screen edge because it shifts and may change the selection under the pointer | adopt | The select list opens below or above, never over the current value, so nothing is chosen by accident | select |
| nx93-07-101 | With many ordinary text buttons in the panel, a pop-up list may fit better visually | adopt | Select where buttons already crowd the panel | select, button |
