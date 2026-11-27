---
session_id:
  - 0324ba22-5562-49e1-9882-8a51a75e26ba
title: "Macintosh Human Interface Guidelines (1992): Human Interface Principles"
document: Macintosh Human Interface Guidelines (1992)
source: https://aresluna.org/ui-style-guides/Apple%20historic/Macintosh%20Human%20Interface%20Guidelines%20%281992%29.pdf
pdf_pages: "27-38"
printed_pages: "3-14"
chapters: [Human Interface Principles]
read: in full
guide_pages: [principles, interaction, menu, popover-dialog, writing, progress, messages, colour, motion, data-table, form, reading-page, tool-page, app-shell, icons, checkbox-radio, button, layout, accessibility]
---

# Macintosh Human Interface Guidelines (1992): Human Interface Principles

## Chapter structure

Chapter 1 opens Part One, "Fundamentals". It has two sections. "The Human Interface Design Principles" gives eleven
principles in this order: Metaphors, Direct Manipulation, See-and-Point, Consistency, WYSIWYG, User Control,
Feedback and Dialog, Forgiveness, Perceived Stability, Aesthetic Integrity, Modelessness. "Additional Issues to
Consider" adds Knowledge of Your Audience and Accessibility. The chapter is prose with three figures: a folder icon
dragged across the desktop (1-1, direct manipulation), a bad and a helpful error message (1-2), and a menu of
arbitrary symbols beside a plain menu (1-3, "Don't use arbitrary graphic elements"). Rules are imperative sentences
in the prose, plus one checklist of consistency questions and two bulleted lists of acceptable modes. The chapter
says the principles conflict at times; choose the one that matters most for the task.

## Rules

### Human Interface Principles

#### The Human Interface Design Principles

- The principles help you build a product that meets the Macintosh standard and is based on what is known about
  people.
- You can't follow all the principles all the time. When they conflict, decide by which principle or set of
  principles matters most for the task you are solving.

#### Metaphors

- Use metaphors of concrete, familiar ideas to convey concepts and features, and make the metaphors plain, so users
  have expectations to bring to the computer. Example: documents stored in folders that look like file folders.
- The desktop is the primary metaphor: a surface for tools and documents. Folders, the Trash and menus extend it.
- A metaphor suggests a use but doesn't define or limit the implementation: a computer folder can hold any number of
  files. Strike a balance between the metaphor's suggested use and what the computer can add.

#### Direct Manipulation

- An object on the screen stays visible while the user acts on it, and the effect of each operation is visible at
  once. Examples: move a file by dragging its icon; place the cursor in a text field by clicking where it should go.
- Tools give feedback (a drawing tool leaves a line as it moves).
- Users want to see which actions are available at any moment.
- If grave consequences may follow an action, tell users before any damage is done and while they can still change
  their minds.
- Show that a command is being carried out; if it cannot be, say why not and what the user can do instead.
- Highlight topics of interest.
- Animation, used sparingly, is one of the best ways to show that a requested action is being carried out (an
  animated pointer during a long save).

#### See-and-Point

- Users act by choosing from alternatives shown on the screen, pointing with a pointing device, typically a mouse.
- Both desktop paradigms assume users can see what they're doing and point at what they see, and both follow
  noun-then-verb.
- Paradigm one: select an object (the noun), then choose an action (the verb). All actions available for the
  selection are listed in the menus, so users can scan them instead of remembering a command. Example: click a
  document icon, then choose Print from the File menu.
- Paradigm two: drag an object onto another object that has an action (drag a document to the Trash to discard it).
  For this to work, objects must look like what they do.

#### Consistency

- Consistency lets people carry knowledge and skills from one application to another. Use the standard elements of
  the interface for consistency within your application and across applications.
- Visual consistency: once users know what a checkbox looks like, they need no other symbol for choices. Behavioural
  consistency: they learn clicking and pointing once.
- Ask whether the product is consistent within itself, with earlier versions, with the platform's interface
  standards, in its use of metaphors, and with people's expectations.
- Matching people's expectations is the hardest kind; weigh consistency against the target audience and its needs.

#### WYSIWYG (What You See Is What You Get)

- Don't hide features behind abstract commands. People should see what they need when they need it; menus list
  commands so people see their choices instead of remembering and typing names.
- People should be able to find every available feature. If features must start hidden, show where to find more
  choices. A stepped interface shows the choice most users want most of the time and gives a way to more choices (see
  "Using Progressive Disclosure", printed page 35).
- No significant difference between what the user sees on screen and the printed result.
- Let the user control both content and format (spatial layout and font choices).
- Show the results of a change quickly and directly; the user shouldn't wait for a printout or calculate how the page
  will look.

#### User Control

- Let the user, not the computer, initiate and control actions. People learn best when actively engaged.
- Don't offer only the alternatives judged "good" for the user, or "protect" users from detailed decisions; that puts
  the computer in control.
- Balance giving users the capabilities they need against preventing them from destroying data. Where data may be
  destroyed by accident, warn (usually with an alert box) and still let them proceed if they confirm.

#### Feedback and Dialog

- Keep users informed. Give feedback as they work, as immediately as possible.
- When the user starts an action, show an indicator, visual or auditory or both, that the input was received and is
  being acted on.
- Give as much information as possible about how long operations take.
- When the application can't respond because it is busy, say what to expect, describe the delay, why it occurs and
  how long it will take, and how to get out of the situation whenever possible.
- Give direct, simple feedback people understand. Not "The computer unexpectedly crashed. ID = 13." Say exactly which
  situation caused the error (for example, not enough memory) so the user can avoid it next time (Figure 1-2).

#### Forgiveness

- Make actions generally reversible, so people can explore without damaging anything; build safety nets.
- Always warn people before a task that causes irretrievable data loss. Alert boxes are a good way.
- With clear options and timely feedback, learning should be nearly error-free; frequent alert boxes mean something
  is wrong with the design.

#### Perceived Stability

- Give an understandable, familiar, predictable environment with stable reference points.
- Visual stability: the desktop as a two-dimensional space, and consistent elements (menu bar, window border). It is
  the perception of stability that matters, not strict physical stability.
- Conceptual stability: a clear, finite set of objects and a clear, finite set of actions on them.
- Unavailable actions are not removed from the display; they are dimmed.

#### Aesthetic Integrity

- Information is well organised and consistent with the principles of visual design; design to be pleasant to look at
  for a long time. Consider a graphic designer.
- Keep the graphics simple. Limit the number of elements and their behaviours.
- Don't clutter the screen with too many windows, overload the user with complex icons, or put dozens of buttons in
  dialog boxes.
- Follow the graphic language of the interface and don't change the meaning of standard items: checkboxes used for
  both multiple and exclusive choices dilute the element.
- Don't use arbitrary graphic images for concepts. Nonstandard symbols in menus or dialogs may mean something else to
  others. If you need new symbols, use images that convey meaning by representation, analogy or metaphor (Figure 1-3;
  see "Extending the Interface", printed page 38).
- Match the graphic element to users' expectations of its behaviour: push buttons look as though they push in;
  slider indicators slide to change values.
- Give users some control over the look of their environment. When a user sets up a layout, it stays that way until
  the user changes it.

#### Modelessness

- Mostly create modeless features that let people do what they want when they want. Avoid modes: a mode restricts
  operations and locks the user into one operation until it is done. Preserve the user's control of the task and the
  order of operations.
- Modes are sometimes the best answer. Acceptable modes:
  - Long-term modes (word processing as opposed to graphics editing; each application is a mode).
  - Short-term "spring-loaded" modes the user must keep up by acting (holding the mouse button to scroll, holding
    Shift to extend a text selection).
  - Alert modes, where the user must fix an unusual situation before going on. Keep these to a minimum.
- Other modes are acceptable if they emulate a familiar real-life modal situation (choosing a drawing tool), change
  only the attributes of something and not its behaviour (bold and underline typing modes), or block most normal
  operation to stress the modality, as in error conditions the software can't cure (a dialog that disables all menu
  items except Close).
- A mode must have a clear visual indicator of the current mode, near the object most affected (the pointer becomes a
  pencil, paintbrush, spray can or eraser).
- Getting into and out of a mode must be very easy (click a different palette symbol).

#### Additional Issues to Consider: Knowledge of Your Audience

- Identifying and understanding the target audience is among the most important first steps; study the people in it.
- Write scenarios of a typical day of a user; consider work spaces, tools, constraints; visit real workplaces.
- Analyse the steps of each task people will want to do and design the product to support them step by step.
- Involve users throughout design; test prototypes with people who fit the audience description; design around
  people's capabilities, not the computer's (see "Involving Users in the Design Process", printed page 41).

#### Additional Issues to Consider: Accessibility

- The computer should be accessible to everyone who chooses to use it. Users vary in age, style and ability, and may
  have physical or cognitive limitations or linguistic differences; identify how your audience differs and its needs.
- Make it easy to use the product with different input and output devices. If you build specialised hardware or
  software for people with physical limitations, work with application developers so their software supports it.
- Build in worldwide support from the start of development; take stock of the cultural and linguistic needs of the
  audience (see "Worldwide Compatibility", printed page 16, and "Universal Access", printed page 24).

## What still holds

- Noun-then-verb: select, then act, with every available action findable in a menu; drag onto a target as the second
  way.
- Direct manipulation with immediate, visible results.
- Consistency with the platform's standard elements and within the product; don't change what a standard element
  means.
- Make features findable; reveal more with progressive disclosure instead of hiding.
- Feedback for every action, progress and time for long work, and error messages that name the cause and the fix.
- Forgiveness: reversible actions and a warning before irretrievable loss; many confirmations signal a design fault.
- Stability: dim unavailable commands instead of removing them; keep the user's layout until they change it.
- Few elements, few behaviours, no arbitrary symbols.
- Modeless by default; a mode needs a visible indicator near what it affects and an easy exit.
- Know the audience and design for accessibility and other languages from the start.
- Not taken: the printed-page WYSIWYG rule applies only where the system prints; the desktop-and-Trash metaphor
  belongs to the Finder; animated wristwatch pointers are superseded by in-place progress.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| 1992-principles-01 | When principles conflict, choose by which matters most for the task at hand. | adopt | Stated in the introduction to the principles. | principles |
| 1992-principles-02 | Use plain metaphors of concrete, familiar ideas so users bring expectations to the interface. | adopt | | principles |
| 1992-principles-03 | A metaphor suggests a use but doesn't limit the implementation; balance its suggested use with what software can add. | adopt | | principles |
| 1992-principles-04 | The desktop with folders and Trash as the primary metaphor. | leave | outside the desktop-only scope: the OS desktop and Finder, which the system's apps and sites never draw | - |
| 1992-principles-05 | Direct manipulation: the object stays visible while acted on and the effect shows at once. | adopt | Drag, resize and inline edits show their result during the gesture. | principles, interaction |
| 1992-principles-06 | Tools give feedback as they are used. | adopt | | interaction |
| 1992-principles-07 | Show which actions are available at any moment. | adopt | Available actions are visible controls or menu items; unavailable ones are disabled, not hidden. | principles, menu |
| 1992-principles-08 | Tell users of grave consequences before damage is done and while they can still change their minds. | adopt | | popover-dialog, writing |
| 1992-principles-09 | Show that a command is being carried out; if it can't be, say why and what to do instead. | adopt | | progress, messages, writing |
| 1992-principles-10 | Highlight topics of interest. | adapt | Use the accent's selection and current-place uses only, not decorative highlight. | colour |
| 1992-principles-11 | Animation, used sparingly, shows a requested action is being carried out (animated pointer). | adapt | Waiting shows in-place progress (spinner or bar in the control or region), not an animated pointer. | motion, progress |
| 1992-principles-12 | See-and-point: users choose among alternatives shown on screen and point at what they see. | adopt | | principles |
| 1992-principles-13 | Noun-then-verb: select an object, then choose an action; every action available for the selection is listed in the menus. | adopt | Selection first, then toolbar or menu action; every action also has a menu or keyboard route. | principles, menu, data-table |
| 1992-principles-14 | Drag an object onto another that carries an action; objects must look like what they do. | adopt | Drop targets show what the drop does. | interaction |
| 1992-principles-15 | Use the standard elements for consistency within the app and across apps. | adopt | Use the system's components; no one-off variants. | principles |
| 1992-principles-16 | Visual and behavioural consistency: one symbol per kind of choice; learn clicking and pointing once. | adopt | | principles, interaction |
| 1992-principles-17 | Check consistency within the product, with earlier versions, with platform standards, in metaphors, and with people's expectations. | adopt | | principles |
| 1992-principles-18 | Don't hide features behind abstract commands; people see what they need when they need it. | adopt | | principles, menu |
| 1992-principles-19 | Every feature is findable; if one starts hidden, show where to find more choices (stepped interface). | adopt | Progressive disclosure with a labelled control such as "More options". | principles, form |
| 1992-principles-20 | No significant difference between the screen and the printout. | adapt | Applies only where a page prints or exports: print styles and exports match the screen content and order. | reading-page |
| 1992-principles-21 | Let the user control both content and format of the document. | adopt | | tool-page |
| 1992-principles-22 | Show the result of a change quickly and directly. | adopt | | interaction |
| 1992-principles-23 | The user, not the computer, initiates and controls actions; don't offer only the "good" alternatives. | adopt | | principles |
| 1992-principles-24 | Where data may be destroyed by accident, warn and still let the user proceed on confirmation. | adapt | Prefer Undo; confirm only irreversible loss, per feedback-04 in reference/apple-foundations/feedback.md. | popover-dialog |
| 1992-principles-25 | Give feedback as the user works, as immediately as possible, visual or auditory. | adapt | Visual feedback always; sound is optional extra (reference/apple-foundations/feedback.md, feedback-01). | interaction, messages |
| 1992-principles-26 | Say how long operations take. | adopt | Determinate progress with time or count where known. | progress |
| 1992-principles-27 | When busy, say what to expect, why the delay, how long, and how to get out. | adopt | Progress with a Cancel where the work can stop. | progress, messages |
| 1992-principles-28 | Error messages name the exact cause in plain words so the user can avoid it; no codes such as "ID = 13". | adopt | | writing, messages |
| 1992-principles-29 | Make actions generally reversible so people can explore safely. | adopt | Undo for edits and deletes. | principles |
| 1992-principles-30 | Always warn before a task that causes irretrievable data loss. | adopt | | popover-dialog, messages |
| 1992-principles-31 | Frequent alert boxes mean something is wrong with the design. | adopt | | popover-dialog |
| 1992-principles-32 | Give stable reference points: consistent frame elements that stay put. | adopt | Top bar and nav bar stay in place across pages. | principles, app-shell |
| 1992-principles-33 | A clear, finite set of objects and of actions on them. | adopt | | principles |
| 1992-principles-34 | Dim unavailable actions; don't remove them from the display. | adopt | Disabled state for unavailable menu items and buttons. | interaction, menu |
| 1992-principles-35 | Information well organised and pleasant to look at for long periods; use a graphic designer. | adopt | | principles |
| 1992-principles-36 | Keep graphics simple; limit the number of elements and their behaviours. | adopt | | principles |
| 1992-principles-37 | Don't clutter with too many windows, complex icons, or dozens of buttons in a dialog. | adopt | | popover-dialog, icons |
| 1992-principles-38 | Don't change the meaning of standard items (checkboxes for both multiple and exclusive choices). | adopt | Checkbox for multiple choices, radio for one. | checkbox-radio |
| 1992-principles-39 | Don't use arbitrary symbols; new symbols convey meaning by representation, analogy or metaphor. | adopt | Icons come from the system set; an icon that acts has a label. | icons |
| 1992-principles-40 | Match an element's look to its expected behaviour (buttons push in, slider thumbs slide). | adapt | Buttons show a pressed state without moving; nothing shifts on a state change. | interaction, button |
| 1992-principles-41 | Give users some control over the look of their environment. | adapt | Users control layout choices (column widths, density, panels); the theme stays light only. | layout |
| 1992-principles-42 | A layout the user sets stays until the user changes it. | adopt | Persist column widths, sort, panel state. | layout, data-table |
| 1992-principles-43 | Prefer modeless features; avoid modes that lock the user into one operation. | adopt | | principles, popover-dialog |
| 1992-principles-44 | Acceptable modes: long-term, spring-loaded, and alert modes; keep alert modes to a minimum. | adopt | | popover-dialog |
| 1992-principles-45 | Other acceptable modes: emulate a real modal situation, change attributes only, or block operation to stress an incurable error. | adopt | | popover-dialog |
| 1992-principles-46 | A mode has a clear visual indicator near the object most affected. | adopt | Selected tool shown in its toolbar and in the pointer where relevant. | interaction, tool-page |
| 1992-principles-47 | Getting into and out of a mode is very easy. | adopt | One click on another tool, or Esc. | interaction |
| 1992-principles-48 | Identify and study the target audience first; write day-in-the-life scenarios; visit workplaces. | adopt | | principles |
| 1992-principles-49 | Analyse each task's steps and design to support them step by step. | adopt | | principles |
| 1992-principles-50 | Involve users throughout; test prototypes with people who fit the audience; design for people's capabilities. | adopt | | principles |
| 1992-principles-51 | Accessible to everyone; identify how the audience differs (age, ability, language) and its needs. | adopt | | accessibility |
| 1992-principles-52 | Support different input and output devices. | adopt | Full keyboard reach and screen-reader names. | accessibility |
| 1992-principles-53 | Work with developers of specialised hardware for people with physical limitations. | leave | outside the desktop-only scope: assistive hardware development | - |
| 1992-principles-54 | Build worldwide support in from the start. | adopt | Logical properties and external strings, per reference/apple-foundations/right-to-left.md. | layout, writing |
