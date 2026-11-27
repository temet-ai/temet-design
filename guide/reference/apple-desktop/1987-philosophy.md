---
session_id:
  - 0324ba22-5562-49e1-9882-8a51a75e26ba
title: "Human Interface Guidelines: The Apple Desktop Interface (1987): Philosophy"
document: "Human Interface Guidelines: The Apple Desktop Interface (1987)"
source: https://aresluna.org/ui-style-guides/Apple%20historic/Apple%20Human%20Interface%20Guidelines%20-%20The%20Apple%20Desktop%20Interface%20%281987%29.pdf
pdf_pages: "15-32"
printed_pages: "1-18"
chapters: [Philosophy]
read: in full
guide_pages: [principles, motion, interaction, menu, popover-dialog, writing, messages, accessibility, reading-page, progress, app-shell, layout, typography, icons, text-styles, status-label, tool-page, colour]
---

# Human Interface Guidelines: The Apple Desktop Interface (1987): Philosophy

## Chapter structure

Chapter 1 opens with a view of the user, then gives ten general design principles, the principles of graphic
communication, a strategy for programming, user testing and designing for disabled people. Sections: A view of the
user; General design principles (Metaphors from the real world, Direct manipulation, See-and-point, Consistency,
WYSIWYG, User control, Feedback and dialog, Forgiveness, Perceived stability, Aesthetic integrity); Principles of
graphic communication (Visual consistency, Simplicity, Clarity); A strategy for programming (Modelessness, The event
loop, Reversible actions, The screen, Plain language); User testing (The design process, Test subjects, Procedures);
Designing for disabled people (Vision, Hearing, Other disabilities). Each principle starts with one to four bold rule
sentences, then prose. There are no figures or tables. PDF 32 is blank.

## Rules

### Philosophy

The interface is meant to be user centered rather than "user friendly", good for people in general rather than only
beginners, direct and effective rather than simple, and accessible rather than only easy to learn.

#### A view of the user

- People aren't trying to use computers; they're trying to get their jobs done.
- People are curious and learn best by active, self-directed exploration.
- People want a sense of control and to see and understand the results of their own actions.
- People are skilled with symbols (verbal, visual, gestural) and most productive when the environment is enjoyable
  and challenging.

#### General design principles

Ten fundamental principles.

#### Metaphors from the real world

- Use concrete metaphors and make them plain, so users have a set of expectations to apply.
- Whenever appropriate, use audio and visual effects that support the metaphor.
- The desktop is the primary metaphor; many elements (scroll bars, pull-down menus) have no clear physical
  counterpart, and that is fine. Other metaphors consistent with the desktop can fit in; the metaphor need not be
  taken to its logical extremes.

#### Direct manipulation

- Users want to feel that they are in charge of the computer's activities.
- Physical actions should have physical results; tools should give feedback (a key click as the character appears; a
  line as the drawing tool moves).
- Highlight topics of interest. Show what functions are available at any given moment.
- If grave consequences might follow from a function, tell users before any damage is done.
- Give clues that a command is being carried out, or, if it cannot be, why not and what they can do instead.
- Visual effects such as animation show that a requested action is being carried out (a closing window appears to
  shrink into its icon).

#### See-and-point (instead of remember-and-type)

- Users select actions from alternatives presented on the screen.
- The general form of user actions is noun-then-verb: "Hey, you, do this."
- Users rely on recognition, not recall; they shouldn't have to remember anything the computer already knows.
- The average user is not a programmer.
- Paradigm one: select an object (noun), then an action (verb) from the menus. All actions available for the
  selection are listed in the menus, so users can scan them.
- Paradigm two: drag an object onto another object that has an action (trash, folder, disk). Users must remember what
  the target is for, so objects must look like what they do.
- Keyboard equivalents are a logical extension for users certain of the action, but must be an alternative to
  see-and-point, never a substitute. Users must always be able to find a desired object or action on the screen.

#### Consistency

- Applications are consistent within themselves and with one another.
- Within an application there should always be one coherent way to do an action; shortcuts may be added, but the
  familiar, straightforward way must always work.
- Set aside a new solution that exactly fits in favour of a slightly less effective but more common one. Consistency
  should be valued above idiosyncratic cleverness.

#### WYSIWYG (what you see is what you get)

- No secrets from the user, no abstract commands that only promise future results.
- No significant difference between what is on screen and what is printed.
- The user controls content and formatting (layout and fonts); show the result of each choice quickly and directly.

#### User control

- The user, not the computer, initiates and controls all actions.
- Don't make the computer a protector that offers only the "good" alternatives.
- If the user attempts something risky, warn, but let the action proceed if the user confirms.

#### Feedback and dialog

- Keep the user informed. Provide immediate feedback.
- User activities should be simple at any moment, though complex taken together.
- Confirm that an operation is under way and, eventually, that it is finished.
- When the application can't respond because it is busy, tell the user when to expect delays, why, and for how long.
- Tell the user why an operation can't be completed as well as that it can't.
- Keep this communication brief, direct and in the user's vocabulary, not the programmer's.

#### Forgiveness

- Users make mistakes; forgive them.
- Actions are generally reversible; let users know about any that aren't.
- Let users do anything reasonable, know they won't break anything, warn them when they enter risky territory, and let
  them back away or go ahead knowing the consequences.
- Even actions that aren't particularly risky should be reversible.
- Alert messages should be infrequent; a barrage of alerts means something is wrong with the design.

#### Perceived stability

- Users are comfortable in an environment that stays understandable and familiar rather than changing randomly.
- Provide a two-dimensional space and consistent graphic elements (menu bar, window border) as stable landmarks.
- Provide a clear finite set of objects and actions. Unavailable actions are not removed from the display; they are
  dimmed.
- The environment can change as users interact, but users need familiar landmarks.

#### Aesthetic integrity

- Visually confusing or unattractive displays reduce effectiveness.
- Different "things" look different on the screen.
- Users should be able to control the superficial appearance of their workplaces.
- Messes are acceptable only if the user makes them; applications aren't allowed this freedom.

#### Principles of graphic communication

- Good design must communicate, not just dazzle; inform, not just impress.
- The services of a skilled graphic designer are worth the expense.
- As far as possible, commands, features, parameters and the user's data appear as graphic objects.
- Graphics are not merely cosmetic; success is measured by the user's understanding.
- Design icons and graphics on the target screen, not on paper; screens differ (Macintosh Plus square black-and-white
  pixels; Apple II non-square colour pixels).

#### Visual consistency

- The aim is a believable environment where real-world concepts (folders, trash) need not be relearned.
- Photographic realism isn't essential; a well-designed symbol or caricature can convey meaning better than a
  realistic picture.

#### Simplicity

- Simple design is good design. Don't clutter the screen with too many windows, overload the user with complex icons,
  or put dozens of buttons in a dialog box.
- Messages in icons and dialogs must be simple and straightforward.

#### Clarity

- Start from the user's situation or the problem being solved.
- A picture isn't always the answer; sometimes words do the job better.
- Make graphics clear and readable; try them on real users, not fellow artists or programmers.
- The most important part of a graphic should be recognised first, then the second, and so on. Direct the eye with
  arrows, movement and arrangement.
- Alert symbols tell the user whether an alert is a note, caution or warning.
- Animation, used sparingly, draws attention to a place on the screen. Animated pointers reassure the user during a
  lengthy process that the system is alive.

#### A strategy for programming

- Use the system-provided (ROM) tools for compatibility and efficiency; read the current screen size from the system
  rather than assuming constants. (Programming detail.)

#### Modelessness

- With few exceptions, a given action should always have the same result, irrespective of past activities.
- A mode entered unintentionally is especially confusing.
- Acceptable modes: long-term modes (each application is a mode); short-term spring-loaded modes the user must hold
  (mouse button held to scroll, Shift held to extend a selection); alert modes the user must resolve. Keep these to a
  minimum.
- Other modes are acceptable if they emulate a familiar modal real-life situation (choosing a drawing tool), change
  only attributes not behaviour (bold, underline while typing), or block most operations to emphasise the modality
  (error conditions; a dialog that disables all menu items except Close).
- A mode must have a clear visual indicator near the object most affected (MacPaint's pointer becomes a pencil, brush,
  spray can or eraser).
- It should be very easy to get into or out of a mode (click another palette symbol).
- No mode should ever prevent a user from saving a document or quitting the application.

#### The event loop

- Applications are prepared for the user to do anything at any time, in any order.
- Respond to each local request; leave the final destination to the user. Allow the widest range of activities in each
  context (let the user set printing options before there is anything to print).

#### Reversible actions

- Always provide a way out.
- Make actions reversible whenever possible. Users must be able to cancel activities easily, especially ones that
  turn out unexpectedly involved.
- Give a range of deliberate choices to confirm something drastic, complex or time-consuming.

#### The screen

- The screen is the stage for human-computer interaction: it shows the alternatives, then the results, then the
  alternatives again. Managing it well is one of the programmer's most important tasks.

#### Plain language

- Communicate with the user in concise and simple terms; no special language.
- Messages must be very direct and unambiguous and tell users directly the options available.
- Whenever words are involved, the design team should include a skilled writer.

#### User testing

- The primary test of the interface is its success with users.

#### The design process

- Involve users early, while the basic concept can still change; a working prototype is too late. Show paper designs
  or storyboards; refine testing toward screen designs and features later.

#### Test subjects

- There is no typical user. Test "naive experts": people who know the task but not your technology.
- You don't need many people: test a few, analyse, apply, form new questions, repeat. It is iterative.

#### Procedures

- Make objective observations (times, frequencies, error rates) and record the data during the interaction.
- Ask subjects to think aloud (a protocol).
- User testing should be a regular, integral part of the design process.

#### Designing for disabled people

- Changes that help disabled people are often simple and make the program easier for everyone (curb cuts).

#### Vision disabilities

- Support larger text; a "zoom" feature that enlarges characters.
- Don't let use depend on telling colours apart. Present all colour-coded information another way too (text,
  position or highlighting).
- Provide at least the most important manual text in electronic form, searchable, for large print, Braille or speech.

#### Hearing disabilities

- Never rely solely on sound for important information (except music or speech applications). Supplement all audible
  messages with visual cues, or let the user choose visible instead of audible messages.

#### Other disabilities

- Clear simple language, icons with obvious meanings, carefully designed displays help people with cognitive or verbal
  impairments. Don't make success depend on remembering many things.
- Provide macros that combine keystrokes and mouse movements into one keystroke; creating and using them must be clear
  and simple, and a macro must not be easy to invoke by accident.

## What still holds

- People want to finish their work, not operate a computer: design for the task.
- Noun-then-verb, recognition over recall, every action findable on screen; shortcuts only as an extra route.
- One coherent way to do each action; consistency over cleverness.
- The user is in control: warn on risk, then let them proceed.
- Immediate feedback, honest progress (why, how long), and messages in the user's words.
- Forgiveness: reversible actions, easy cancel, few alerts.
- Stability: dim unavailable actions rather than hide them; keep landmarks fixed.
- Modes kept rare, visible near what they affect, easy to leave, and never blocking save or quit.
- Plain language written by a writer; test early with a few naive experts, iteratively.
- Colour never alone; sound never alone; support larger text.
- Not taken: the period's hardware (ROM tools, Apple II pixels), animation of windows zooming into icons as a style,
  and the key-click sound.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| 1987-philosophy-01 | Design for people getting their jobs done, not for using a computer. | adopt | | principles |
| 1987-philosophy-02 | Support learning by self-directed exploration; let people see the results of their own actions. | adopt | | principles |
| 1987-philosophy-03 | Use concrete metaphors and make them plain so users have expectations to apply. | adopt | | principles |
| 1987-philosophy-04 | Use audio and visual effects that support the metaphor, whenever appropriate. | adapt | Motion only where it shows cause and effect, per the motion page; no sound effects. See reference/apple-foundations/motion.md. | motion |
| 1987-philosophy-05 | Don't take a metaphor to its logical extremes; elements without a physical counterpart are fine. | adopt | | principles |
| 1987-philosophy-06 | Users should feel in charge; physical actions have visible results and tools give feedback. | adopt | | principles, interaction |
| 1987-philosophy-07 | Key-click sounds as characters appear. | leave | outside the desktop-only scope; the system's apps and sites play no interface sounds. | principles |
| 1987-philosophy-08 | Highlight topics of interest and show what functions are available at any moment. | adopt | | interaction, menu |
| 1987-philosophy-09 | Tell users about grave consequences before any damage is done. | adopt | Alert dialog before destructive actions. | popover-dialog, writing |
| 1987-philosophy-10 | Show that a command is being carried out; if it cannot be, say why not and what to do instead. | adopt | | messages, writing |
| 1987-philosophy-11 | Animate to show an action is being carried out (a closing window shrinks into its icon). | adapt | Short transitions from the motion tokens that show where something went; no zoom-rect effect. See reference/apple-foundations/motion.md. | motion |
| 1987-philosophy-12 | Users select actions from alternatives presented on screen. | adopt | | principles, menu |
| 1987-philosophy-13 | Noun then verb: select the object, then choose the action. | adopt | | principles, interaction |
| 1987-philosophy-14 | Recognition, not recall; never make users remember what the computer already knows. | adopt | | principles |
| 1987-philosophy-15 | List all actions available for the selection in the menus so users can scan them. | adopt | | menu |
| 1987-philosophy-16 | Drag an object onto a target that has an action; targets must look like what they do. | adopt | | interaction |
| 1987-philosophy-17 | Keyboard equivalents are an alternative to see-and-point, never a substitute; every action can be found on screen. | adopt | Every shortcut has a visible menu item or button. | menu, accessibility |
| 1987-philosophy-18 | Applications are consistent within themselves and with one another. | adopt | | principles |
| 1987-philosophy-19 | One coherent way to do each action; shortcuts may be added but the familiar way always works. | adopt | | principles |
| 1987-philosophy-20 | Value consistency above idiosyncratic cleverness; prefer the common solution over a slightly better new one. | adopt | | principles |
| 1987-philosophy-21 | No secrets, no abstract commands that only promise future results; show results of choices immediately. | adopt | | principles |
| 1987-philosophy-22 | No significant difference between screen and print. | adapt | What is shown is what is exported or shared; print styles match the screen. | reading-page |
| 1987-philosophy-23 | The user, not the computer, initiates and controls all actions; no protector that hides options. | adopt | | principles |
| 1987-philosophy-24 | On a risky action, warn but let the action proceed if the user confirms. | adopt | | popover-dialog |
| 1987-philosophy-25 | Keep the user informed; provide immediate feedback. | adopt | | principles, interaction |
| 1987-philosophy-26 | Keep each step simple, even when the whole task is complex. | adopt | | principles |
| 1987-philosophy-27 | Confirm an operation started and, eventually, that it finished. | adopt | | progress, messages |
| 1987-philosophy-28 | When busy, tell the user when to expect delays, why, and for how long. | adopt | Waiting shows progress. | progress, motion |
| 1987-philosophy-29 | Say why an operation can't be completed as well as that it can't. | adopt | | writing, messages |
| 1987-philosophy-30 | Keep messages brief, direct and in the user's vocabulary, not the programmer's. | adopt | | writing |
| 1987-philosophy-31 | Users make mistakes; forgive them: let them do anything reasonable without breaking anything. | adopt | | principles |
| 1987-philosophy-32 | Make actions reversible, even ones that aren't risky; tell users about any that aren't. | adopt | See reference/apple-foundations/undo-and-redo.md. | principles, writing |
| 1987-philosophy-33 | Warn on entering risky territory and let users back away or go ahead knowing the consequences. | adopt | | popover-dialog |
| 1987-philosophy-34 | Keep alerts infrequent; a barrage of alerts means the design is wrong. | adopt | | messages, popover-dialog |
| 1987-philosophy-35 | Keep the environment stable and familiar; fixed landmarks such as the menu bar and window frame. | adopt | Top bar and nav bar stay in place. | app-shell |
| 1987-philosophy-36 | A clear finite set of objects and actions. | adopt | | principles |
| 1987-philosophy-37 | Dim unavailable actions; don't remove them from the display. | adopt | | interaction, menu |
| 1987-philosophy-38 | Different things look different on the screen. | adopt | | principles |
| 1987-philosophy-39 | Users can control the superficial appearance of their workplace. | adapt | Light theme only; the user controls text size and density, not colours. | layout, typography |
| 1987-philosophy-40 | Messes are acceptable only if the user makes them. | adopt | | principles |
| 1987-philosophy-41 | Good design communicates, not just dazzles. | adopt | | principles |
| 1987-philosophy-42 | Use a skilled graphic designer. | adopt | | principles |
| 1987-philosophy-43 | Show commands, parameters and data as graphic objects where possible. | adopt | | principles |
| 1987-philosophy-44 | Design graphics on the target screen, not on paper. | adapt | Draw and check at 1440 px in the browser, not in a static mock. | icons |
| 1987-philosophy-45 | A well-designed symbol conveys meaning better than photographic realism. | adopt | | icons |
| 1987-philosophy-46 | Simple design: don't clutter with too many windows, complex icons or dozens of buttons in a dialog. | adopt | | principles, popover-dialog |
| 1987-philosophy-47 | Start graphic design from the user's situation or problem. | adopt | | principles |
| 1987-philosophy-48 | A picture isn't always the answer; sometimes words do the job better. | adopt | | icons, writing |
| 1987-philosophy-49 | Try graphics on real users, not fellow artists or programmers. | adopt | | principles |
| 1987-philosophy-50 | Order the visual hierarchy: most important part recognised first, then the next. | adopt | | text-styles, layout |
| 1987-philosophy-51 | Alert symbols distinguish note, caution and warning. | adapt | Severity is an icon, a word and a colour. | status-label, messages |
| 1987-philosophy-52 | Use animation sparingly to draw attention to a place on the screen. | adopt | | motion |
| 1987-philosophy-53 | Animated pointers (wristwatch) show the system is alive during a long process. | adapt | Show a progress indicator in the content, not a busy pointer. See reference/apple-foundations/loading.md. | progress |
| 1987-philosophy-54 | Use system-provided tools; read screen size from the system rather than constants. | adapt | Layout follows the window width, never a fixed screen size. | layout |
| 1987-philosophy-55 | A given action always has the same result, irrespective of past activities. | adopt | | principles, interaction |
| 1987-philosophy-56 | Acceptable modes: long-term, spring-loaded (held), and alert modes; keep them to a minimum. | adopt | | principles |
| 1987-philosophy-57 | Other modes only if they mirror a real modal situation, change attributes not behaviour, or block operations to stress the mode. | adopt | See reference/apple-foundations/modality.md. | popover-dialog |
| 1987-philosophy-58 | Show the current mode clearly, near the object most affected. | adopt | | interaction, tool-page |
| 1987-philosophy-59 | Make entering and leaving a mode very easy. | adopt | | interaction |
| 1987-philosophy-60 | No mode ever prevents saving or quitting. | adopt | | popover-dialog |
| 1987-philosophy-61 | Be ready for the user to do anything at any time, in any order; allow the widest range in each context. | adopt | | principles |
| 1987-philosophy-62 | Always provide a way out: cancel easily, especially when an action turns out involved. | adopt | | popover-dialog, progress |
| 1987-philosophy-63 | Give deliberate choices to confirm drastic, complex or time-consuming actions. | adopt | | popover-dialog |
| 1987-philosophy-64 | The screen shows the alternatives, then the results, then the alternatives again. | adopt | | principles |
| 1987-philosophy-65 | Communicate in concise, simple terms; messages direct, unambiguous, naming the options. | adopt | | writing |
| 1987-philosophy-66 | Include a skilled writer whenever words are involved. | adopt | | writing |
| 1987-philosophy-67 | Test with users; involve them early with paper designs or storyboards. | adopt | | principles |
| 1987-philosophy-68 | Test naive experts; a few at a time, iteratively. | adopt | | principles |
| 1987-philosophy-69 | Record objective observations (time, frequency, errors) and think-aloud protocols; testing is a regular part of design. | adopt | | principles |
| 1987-philosophy-70 | Changes for disabled people help everyone; design with them in mind. | adopt | | accessibility |
| 1987-philosophy-71 | Support larger text (a zoom feature). | adopt | Text scales with browser zoom; layout holds at 200%. | accessibility, typography |
| 1987-philosophy-72 | Never depend on telling colours apart; repeat colour-coded information in text, position or highlighting. | adopt | | accessibility, colour |
| 1987-philosophy-73 | Provide documentation in electronic, searchable form. | adopt | | accessibility |
| 1987-philosophy-74 | Never rely on sound alone; supplement audible messages with visual cues. | adopt | | accessibility |
| 1987-philosophy-75 | Clear language, obvious icons and careful displays; don't depend on remembering many things. | adopt | | accessibility |
| 1987-philosophy-76 | Provide macros that are clear to create and hard to invoke by accident. | leave | outside the desktop-only scope; macros are an OS service, not something the system's apps draw. | accessibility |
