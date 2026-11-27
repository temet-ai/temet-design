---
session_id:
  - 0324ba22-5562-49e1-9882-8a51a75e26ba
title: "Apple Human Interface Guidelines (2009): Application Design Fundamentals"
document: "Apple Human Interface Guidelines (2009)"
source: https://aresluna.org/ui-style-guides/Apple%20Mac/Apple%20Human%20Interface%20Guidelines%20%282009%29.pdf
pdf_pages: "23-58"
printed_pages: "23-58"
chapters: [The Design Process, Characteristics of Great Software, Human Interface Design, Prioritizing Design Decisions]
read: in full
guide_pages: [principles, colour, typography, elevation, motion, icons, writing, accessibility, text-styles, layout, interaction, button, menu, text-field, checkbox-radio, tabs, status-label, inline-message, progress, tooltip, top-bar, app-shell, panel, data-table, images, form, popover-dialog, messages, reading-page]
---

# Apple Human Interface Guidelines (2009): Application Design Fundamentals

## Chapter structure

Part I has a one-page introduction (PDF 23) and four chapters. Chapter 1, The Design Process (25-30), covers
involving users (audience, task analysis, prototypes, observation), guidelines for user observations, and making
design decisions (feature cascade, the 80 percent solution). Chapter 2, Characteristics of Great Software (31-38),
gives seven goals (high performance, ease of use, attractive appearance, reliability, adaptability,
interoperability, mobility), each a paragraph and a bulleted list of guidelines. Chapter 3, Human Interface Design
(39-52), states the principles (metaphors, mental model, explicit and implied actions, direct manipulation, user
control, feedback, consistency, WYSIWYG, forgiveness, perceived stability, aesthetic integrity, modelessness,
managing complexity), then worldwide compatibility and universal accessibility, then extending the interface.
Chapter 4, Prioritizing Design Decisions (53-58), is a three-layer pyramid (Figure 4-1: minimum requirements,
features users expect, differentiation) with a bulleted list per layer. The only figure is the pyramid. Rules are
imperative bullets and prose; examples are Apple applications (iTunes, iCal, Automator, Finder).

## Rules

### The Design Process

#### Involving Users in the Design Process

- Expose designs to users in every phase; finding usability problems early saves time and money.

#### Know Your Audience

- Identify the target audience and analyse similar products and their audiences.
- Write scenarios of a typical day of a user; consider their environments, tools and constraints; visit real
  workplaces where possible.
- Test prototypes with people who fit the audience throughout; design for people and their capabilities, not
  computers.
- You know more than your customers: use that to choose defaults and presentation, but you are not designing for
  yourself.

#### Analyze User Tasks

- Define the tasks; discover the mental model (components, organisation, workflow) by looking at how people do the
  task without a computer: their terminology, concepts, objects, gestures.
- Reflect these, but don't replicate every offline step; use the computer's strengths to streamline.

#### Build Prototypes

- Prototype the initial design, with or without code (storyboards, prototyping software).
- Prototype quickly and only to improve the design; don't reuse prototype code in the final product.

#### Observe Users

- Let target users try the prototype; watch, listen, videotape. Designers and engineers may watch but must not
  interact with participants.
- Limit tests to key areas and the tasks from the task analysis. Instructions are clear and complete but don't
  explain what you are testing.
- Revise and test again; repeat as often as needed.

#### Guidelines for Conducting User Observations

- Methods include usability testing, cognitive, group and heuristic walkthroughs, on-site observation. Testing is
  not an experiment; it gives no statistical data, but shows where people struggle.
- Use a professional facility if possible; otherwise colleagues across the company. Some testing is far better than
  none.
- Introduce yourself and the purpose in general terms; usually don't say what you observe; you test the product,
  not the participant.
- Say how long it takes and that quitting at any time is fine; quitting may show the task is too hard.
- Think-aloud protocol: explain it; practise with a simple task such as making a cup of coffee.
- Describe what the participant will do, the materials and equipment; never demonstrate what you are testing.
- Let participants work without interference or help. Decide beforehand when you will step in (for example after
  at least 3 minutes of struggle, or for a set of problems); intervene if the participant becomes very frustrated.
- Conclude by explaining what you were finding out and answer questions.
- Use the results: mistakes point to faulty design, not to user inexperience or lack of intelligence.
- Watch for patterns: one user's problem may be explainable and discarded; otherwise treat it as a fault.
- Review results with a cross-functional team (product management, marketing, engineering, interface design,
  documentation, QA).

#### Making Design Decisions

- Weigh each feature's costs against benefits. Every feature makes the application larger, slower and more complex;
  takes time from refining existing features; expands documentation; risks breaking existing features; adds
  validation time.

#### Avoid Feature Cascade

- Keep to the program's original intent; include only features relevant to the main workflow. The best products are
  those whose features are tightly integrated with their solutions, not those with the most features.

#### Apply the 80 Percent Solution

- Design to meet the needs of at least 80 percent of users; designing for the 20 percent who are power users may
  make it unusable for the rest. Involve a broad range of users.

### Characteristics of Great Software

- Not every goal is practical in every case; the audience's needs decide.

#### High Performance

- Performance is perceived speed; software that spends more time processing than responding to the user seems
  slow.
- Use metrics, never assumptions, to find problems; tune throughout development against goals in the
  requirements; act immediately when performance degrades.
- Use threads for responsiveness; avoid polling; eliminate unnecessary I/O; load resources only when needed, then
  cache.
- Modern APIs, appropriate technologies, Mach-O, virtual memory, Shark (programming detail, one line).

#### Ease of Use

- Use metaphors of concrete, familiar ideas and make them obvious.
- Focus on solutions, not features; no features added only for competitive reasons.
- Packaging states system requirements and contains everything needed to start.
- Set intelligent defaults; avoid a lengthy configuration; offer a setup assistant if information is needed; let
  users change settings in preferences.
- Don't present too much at once; use progressive disclosure and let users hide what they don't need.
- Bundle the application; support plug-and-play hardware standards (distribution and hardware detail).
- Don't assume one user is logged in.
- Error messages say what happened, why, and the options for proceeding; offer a workaround; prevent data loss.
- Use display names, not raw pathnames and filenames.
- Let users explore without irreversible damage: Undo, Redo, and Revert for files.
- Internationalise and localise; make the application accessible; provide documentation (Apple Help).

#### Attractive Appearance

- Use high-quality graphics both for appearance and to convey information. The system uses pulsing buttons and
  transparency effects.
- Follow Part III; look professionally designed; use high-quality graphics and icons, from a professional firm if
  needed.
- Adopt standard controls, menus and dialogs; don't replace them with custom ones. Read Extending the Interface
  before creating or changing an element.
- Use 32-bit colour; use Interface Builder metrics; render with modern APIs (technical detail).

#### Reliability

- A reliable program earns trust, keeps data intact and handles complex situations without crashing; this matters
  most for long-running work.
- The interface is predictable: the same actions give the same results.
- What is printed matches the screen.
- Reduce data loss on import and export; if not all data can be imported, warn and offer to work on a copy.
- Test under many conditions: network down, a volume disappearing.
- State system requirements; don't assume low-end hardware works until tested.
- Anticipate errors and handle them gracefully.
- Validate user input; use formatters for numbers and dates.
- Use debugging tools, modern and standards-based APIs (development detail).

#### Adaptability

- Keep working when conditions change: if the network goes down, let the user work offline; if resources are
  locked, find another way.
- If a volume or the network disappears, offer saving elsewhere or reconnecting later.
- Don't assume hardware (not all keyboards have the same keys), locale (date, time, number and address formats) or
  execution environment (read-only in NetBoot).
- Discover services automatically; don't make the user type an IP address or configure DNS.
- Respond to screen changes by adjusting window locations and dimensions.
- Modern APIs; no custom drivers (technical detail).

#### Interoperability

- Support moving data in and out: the Clipboard, drag and drop, scripting, services.
- Avoid custom file formats; if needed, provide import and export. Use the same format on all platforms; support
  filename extensions; use standard interchange protocols (XML).
- Store configuration in plain-text files the user can edit or script.
- Design the scripting object model for flexibility (AppleScript detail).

#### Mobility

- Don't waste battery by polling or accessing peripherals; don't break on moving, changing monitors, sleep or wake.
- Be completely idle when there is nothing to do.
- Don't require the program CD; allow a full local install.
- Minimise disk access.
- Adapt to network changes; if a network volume disappears, notify and offer another volume.
- Don't assume a fixed screen size; if a monitor disappears, move its windows so they stay visible.

### Human Interface Design

#### Human Interface Design Principles

- These principles drive the design of the Mac OS X interface.

#### Metaphors

- Use metaphors of concrete, familiar ideas and make them obvious (folders for documents, playlists, albums).
- A metaphor suggests a use but need not limit it (the Trash holds more than a wastebasket).

#### Reflect the User's Mental Model

- Discover the user's mental model before designing; reflect its components, organisation and workflow in window
  layout, menus, toolbars and panels. (The iTunes example: a sortable song list as the largest pane, a smaller pane
  of playlists that controls the list, familiar playback controls, the standard search field.)
- Familiarity: reflect the model's symbols and terms; use standard components for standard functions such as
  searching and navigating hierarchies.
- Simplicity: the basic components do not compete with optional details for attention.
- Availability: keep key features and settings available; don't hide them deep in submenus or only in a contextual
  menu. Infrequent tasks go in menus rather than dedicated controls in the main window.
- Discoverability: give cues; if an element is clickable it must look clickable; don't make controls invisible to
  inexperienced users. Don't discourage discovery by making actions hard to reverse.

#### Explicit and Implied Actions

- Every operation is: see the object, select it, act on it.
- Explicit actions state their result: a menu lists commands for the selection; dimmed or enabled shows validity;
  nothing to memorise.
- Implied actions show their result through visual cues or context (drag to the Trash). Users must recognise the
  objects, the manipulation and the consequences.
- Choose per task from the mental model; explicit controls (checkboxes, text fields) where specific information is
  needed.

#### Direct Manipulation

- The object stays visible while acted on and the effect is immediately visible.
- Support direct manipulation where users expect it; don't force controls for manipulating data (drag a book onto a
  patron rather than a window, two selections and a Check Out button).

#### User Control

- The user, not the computer, initiates and controls actions. Computer-in-control is best confined to parts for
  novices. Match the level of control to the audience.
- Where data could be destroyed accidentally, always warn, but let the user proceed.

#### Feedback and Communication

- Always indicate that input was received and is being acted on. If a command can't be carried out, say why and
  what can be done instead.
- Use animation sparingly to show an action is happening and to make relationships clear (minimise into the Dock,
  sheets unfurl from the title bar, drawers slide out).
- For lengthy operations show a progress indicator with an estimate ("about a minute remains") and steps ("Copying
  30 of 850 files").
- If the application doesn't respond to events for 2 seconds, the system shows the spinning wait cursor; users may
  then think it is frozen and force quit.
- Error messages say exactly what caused the error ("There's not enough space on that disk to save the document")
  and what to do ("Try saving the document in another location").
- A background process never shows a dialog or window asking for settings or information; it starts or brings
  forward the foreground application (bounce its Dock icon). A background-only application may show an alert that
  directs the user to another application.

#### Consistency

- Consistent with platform standards: reserved and recommended shortcuts for their purposes; standard solutions to
  standard tasks.
- Consistent within itself: terminology, icons always meaning the same thing, concepts presented alike, similar
  controls in similar places.
- Consistent with earlier versions: terms and meanings and fundamental concepts unchanged.
- Consistent with expectations: no extraneous features; conforms to the mental model. Weigh this against the
  audience's range of expertise.

#### WYSIWYG (What You See Is What You Get)

- No significant difference between screen and final output; show results of changes immediately; preview if
  needed.
- Make every feature findable: don't hide features by leaving them out of menus. Commands in toolbars or contextual
  menus, which may be hidden, are also in menu bar menus.

#### Forgiveness

- Make most actions easily reversible; give safety nets (Undo, Revert to Saved).
- Warn before irreversible data loss. Frequent alerts suggest design flaws.
- Anticipate common problems and warn of side effects; give feedback at every stage.

#### Perceived Stability

- Standard elements (menu bar, window controls) give a familiar, predictable environment.
- A clear, finite set of objects and actions: a command that doesn't apply is dimmed, not omitted.
- Preserve user settings such as window sizes and positions until the user changes them.
- Status and feedback add to stability.

#### Aesthetic Integrity

- Information is well organised and consistent with good visual design; pleasant even when viewed for a long time.
- Keep graphics simple and use them only when they enhance usability. Don't overload windows and dialogs with
  dozens of icons or buttons. Don't use arbitrary symbols for concepts.
- Icons at the highest quality; text anti-aliased; font size and type consistent within a window; control size
  consistent within a window (don't mix small and standard controls).
- Match an element to its expected behaviour; don't change standard items: checkboxes for multiple choices, never
  mutually exclusive ones; push buttons for immediate commands such as "Open"; don't use push buttons to show
  pop-up menus or as tabs; don't use bevel buttons as tabs.

#### Modelessness

- Let users do anything at any time; avoid modes that lock them into one operation. Drawers and sheets replace
  application-modal dialogs.
- Acceptable modes: short-term modes kept by constant action (holding the mouse button to scroll, Shift to extend a
  selection); alerts (keep them few); installers and assistants.
- Other modes are acceptable if they emulate a familiar modal situation (choosing drawing tools), change only
  attributes and not behaviour (bold and underline typing), or block most of the system to emphasise the mode (a
  dialog allowing only Cut, Copy, Paste).
- A mode has a clear visual indicator and is easy to enter and leave (pointer shape per tool; segmented controls).

#### Managing Complexity in Your Software

- A simple design is a good design; the more complex the task, the simpler and more focused the interface.
- Progressive disclosure: common choices first, an option to see more (disclosure triangles or disclosure buttons).
- Inspector windows (and Info windows) move extra information and settings to a window the user can hide.
- Preferences let novices and experts fit the application to their needs.

#### Keep Your Users in Mind

- Consider language and special needs.

#### Worldwide Compatibility

- Build in worldwide compatibility from the start.
- Cultural Values: make visible elements localisable; regions differ in colour, graphics, calendars, text and time;
  symbols such as electrical outlets and currency differ. Images can offend (the owl). Avoid seasons, holidays and
  calendar events, or make them localisable. Support other calendars through locale settings; let the system format
  dates, times and numbers. Support other address formats.
- Language Differences: avoid colloquialisms and nonstandard syntax; choose words carefully for menus, dialogs and
  help. English text can grow up to 50 percent when translated. Use complete sentences in strings; don't
  concatenate strings into sentences, because word order changes (German verbs at the end).
- Text Display and Text Editing: support Unicode. Text isn't always left-aligned and left-to-right, including
  labels and static text; right-to-left text is right-aligned. Text may be spoken by a screen reader. Don't assume a
  particular font is present.
- Resources: keep region-dependent text in separate resources so it can be translated without code changes. Plan
  layouts for text size, location and direction; make alignment easy to change. Lay out by logical flow: the most
  important objects at upper left for left-to-right languages, reversed for right-to-left.

#### Universal Accessibility

- Build in access from the start; increase productivity for everyone; don't let an accommodation burden people
  without that disability.
- Never override built-in accessibility features, such as doing every function from the keyboard, or any preference
  the user set for a disability. Test with the assistive features; understand the audience before overriding any.
- Visual Disabilities: support high contrast and different text sizes; follow the layout guidelines for spacing
  and alignment; test with VoiceOver. Never rely solely on colour; colour coding is always redundant to text,
  position or highlighting. Letting users choose colours helps.
- Hearing Disabilities: never rely solely on sound; give a visual cue too; use the standard system alert sound.
  Hardware: activity lights, external amplification jacks.
- Physical Disabilities: support Sticky Keys (keys pressed in sequence), key-repeat and delay settings, full
  keyboard access and Mouse Keys. Don't override keyboard navigation settings or shortcuts of assistive
  technologies, which take precedence. Hardware: no latches that need fine motor control.

#### Extending the Interface

- Extend only when standard elements can't meet a need, and only in line with the principles.
- Build on the Existing Interface: don't copy other platforms' elements or behaviours. Start from the existing
  visual and behavioural language (look and feel). Visual cues (the arrow on a pop-up menu) identify elements;
  users expect a push button to highlight when clicked and act at once, perhaps dismissing a dialog.
- Don't Assign New Behaviors to Existing Objects: use standard elements the standard way; a new behaviour needs a
  new element.
- Create a New Interface Element Cautiously: first make sure existing elements or combinations can't do it; custom
  elements must be kept up to date; usability-test any new element.

### Prioritizing Design Decisions

- Three layers (Figure 4-1, a pyramid): minimum requirements, features users expect, differentiation. User
  satisfaction drives the trade-offs.

#### Meet Minimum Requirements

- Nonnegotiable:
  - Respect the single menu bar; no menu bars in windows.
  - Respect the Dock; don't interfere with its position.
  - Respect the multilayered window environment; follow the window rules for opening, naming, positioning,
    resizing, closing.
  - Put files in the proper locations.
  - Use standard controls and support their prescribed behaviours; custom controls only in very rare cases.
  - Never override system-reserved shortcuts; implement and don't override the recommended ones (Command-S means
    Save in every application).
  - Support the Clipboard: Cut, Copy, Paste.

#### Deliver the Features Users Expect

- Communicate effectively: useful errors, feedback on commands and lengthy tasks, status.
- Support bundles and drag-and-drop installation.
- Create high-quality icons and graphics ("beautiful, realistic, photo-illustrative icons").
- Comply with the layout guidelines: uncluttered windows with conveniently placed controls.
- Provide user assistance: Apple Help and help tags.
- Support drag and drop, with keyboard alternatives.
- Use display names.

#### Differentiate Your Application

- Support modelessness; if modes are needed, show the current status and make entry and exit easy.
- Integrate Spotlight (importer and in-app file search).
- Support fast user switching.
- Internationalise the interface.
- Make the application accessible (full keyboard access, speech, VoiceOver).
- Strive for performance and reliability: perceived performance is processing speed plus response speed; respond
  quickly and report progress; guard against data loss and warn about risks; behave predictably.
- Surprise and delight: anticipate needs; mirror the users' workflow, expectations and experience in terminology,
  window layout, menus and toolbar contents.

## What still holds

- User research, prototypes and observed usability tests, with the facilitator not helping.
- Weigh every feature's cost; avoid feature cascade; design for 80 percent of users.
- Perceived performance: respond at once, report progress with estimates and counts, never freeze the interface.
- Errors say what happened, why and what to do; warn before irreversible loss but let the user proceed.
- Undo, Redo and Revert make exploration safe; preserve user layout settings.
- Reflect the user's mental model; use standard components the standard way; a new behaviour needs a new element.
- Every command is findable in a persistent menu, not only in a toolbar or contextual menu.
- Dim rather than hide unavailable commands; keep one control size and type style per window.
- Modes are rare, visible and easy to leave; progressive disclosure manages complexity.
- Localisation: strings grow up to 50 percent, no concatenated sentences, logical rather than visual layout for
  right-to-left.
- Never rely on colour or sound alone; never override accessibility settings or keyboard navigation.
- Not taken: Aqua's pulsing buttons and transparency, photo-illustrative icons, the Dock, Spotlight importers,
  bundles, fast user switching, CDs, Mach-O and other period technologies.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| 2009-design-fundamentals-01 | Expose designs to target users in every phase of design. | adopt | | principles |
| 2009-design-fundamentals-02 | Identify the target audience and study similar products and their audiences. | adopt | | principles |
| 2009-design-fundamentals-03 | Write scenarios of a typical user day; visit real workplaces. | adopt | | principles |
| 2009-design-fundamentals-04 | Design for people and their capabilities, not computers; you are not designing for yourself. | adopt | | principles |
| 2009-design-fundamentals-05 | Use your knowledge of the application to choose the best defaults and presentation. | adopt | | principles, form |
| 2009-design-fundamentals-06 | Discover the task's mental model from how people do it without a computer: terms, concepts, objects. | adopt | | principles |
| 2009-design-fundamentals-07 | Reflect the offline task without replicating every step; use the computer to streamline. | adopt | | principles |
| 2009-design-fundamentals-08 | Prototype quickly, with storyboards or software; don't ship prototype code. | adopt | | principles |
| 2009-design-fundamentals-09 | Observe users on key tasks; observers don't interact; instructions don't explain what is tested. | adopt | | principles |
| 2009-design-fundamentals-10 | Revise and retest the prototype as often as needed. | adopt | | principles |
| 2009-design-fundamentals-11 | Some testing is far better than none; use colleagues if no lab. | adopt | | principles |
| 2009-design-fundamentals-12 | Tell participants you test the product, not them, how long it takes, and that they can quit at any time. | adopt | | principles |
| 2009-design-fundamentals-13 | Use the think-aloud protocol and practise it on a simple task. | adopt | | principles |
| 2009-design-fundamentals-14 | Never demonstrate what you are testing; don't help; decide beforehand when to step in (for example after 3 minutes); intervene before the participant gives up. | adopt | | principles |
| 2009-design-fundamentals-15 | Treat user mistakes as design faults, not user inexperience; watch for patterns. | adopt | | principles |
| 2009-design-fundamentals-16 | Review results with a cross-functional team. | adopt | | principles |
| 2009-design-fundamentals-17 | Weigh each feature's costs: size, speed, complexity, documentation, risk, validation time. | adopt | | principles |
| 2009-design-fundamentals-18 | Avoid feature cascade; include only features relevant to the main workflow. | adopt | | principles |
| 2009-design-fundamentals-19 | Design for at least 80 percent of users, not the 20 percent of power users. | adopt | | principles |
| 2009-design-fundamentals-20 | Perceived performance: respond to the user rather than spend time only processing. | adopt | | principles, motion |
| 2009-design-fundamentals-21 | Measure performance; never tune on assumptions; set goals early and act when it degrades. | adopt | | principles |
| 2009-design-fundamentals-22 | Load resources only when needed, then cache. | adopt | Lazy-load images and panes. | images |
| 2009-design-fundamentals-23 | Avoid polling; be fully idle when there is nothing to do. | adopt | | principles |
| 2009-design-fundamentals-24 | Shark, Mach-O, CFM, CFNetwork, threads and virtual memory guidance. | leave | outside the desktop-only scope; period programming detail. | principles |
| 2009-design-fundamentals-25 | Focus on solutions, not features; nothing added only for competitive reasons. | adopt | | principles |
| 2009-design-fundamentals-26 | Set intelligent defaults; avoid a lengthy configuration; let users change settings later. | adopt | reference/apple-foundations/settings.md. | form |
| 2009-design-fundamentals-27 | Offer a setup assistant if information is needed at the start. | adapt | Ask only what is needed, after launch; reference/apple-foundations/onboarding.md. | form |
| 2009-design-fundamentals-28 | Don't present too much at once; use progressive disclosure and let users hide what they don't need. | adopt | | principles, panel |
| 2009-design-fundamentals-29 | Error messages say what happened, why, and the options; offer a workaround and prevent data loss. | adopt | | writing, messages |
| 2009-design-fundamentals-30 | Show display names, not raw pathnames and filenames. | adopt | | writing |
| 2009-design-fundamentals-31 | Let users explore without irreversible damage: Undo, Redo, Revert. | adopt | reference/apple-foundations/undo-and-redo.md. | principles |
| 2009-design-fundamentals-32 | Internationalise and localise. | adopt | | writing |
| 2009-design-fundamentals-33 | Make the application accessible. | adopt | | accessibility |
| 2009-design-fundamentals-34 | Packaging lists system requirements; bundle the application; support plug-and-play hardware; don't assume one user. | leave | outside the desktop-only scope; distribution, hardware and OS accounts. | principles |
| 2009-design-fundamentals-35 | Use high-quality graphics to convey information, not only for looks. | adopt | | images, icons |
| 2009-design-fundamentals-36 | Pulsing buttons and transparency effects add dimension. | leave | superseded by the current HIG: reference/apple-foundations/materials.md; no pulsing, transparency only as the elevation page allows. | elevation |
| 2009-design-fundamentals-37 | Look professionally designed from packaging to interface polish. | adopt | | principles |
| 2009-design-fundamentals-38 | Adopt standard controls, menus and dialogs; don't replace them with custom ones. | adopt | Use the `c-*` components. | principles |
| 2009-design-fundamentals-39 | 32-bit colour, Interface Builder metrics, Quartz rendering. | leave | outside the desktop-only scope; period tools. | colour |
| 2009-design-fundamentals-40 | The interface is predictable: the same actions give the same results. | adopt | | principles |
| 2009-design-fundamentals-41 | Printed output matches the screen. | adopt | Print styles keep content and order. | reading-page |
| 2009-design-fundamentals-42 | If import can't keep all data, warn and offer to work on a copy. | adopt | | messages |
| 2009-design-fundamentals-43 | Test under failure: network down, a volume disappearing. | adopt | Every data view has offline and error states. | messages |
| 2009-design-fundamentals-44 | Anticipate errors and handle them gracefully. | adopt | | messages, inline-message |
| 2009-design-fundamentals-45 | Validate user input; use formatters for numbers and dates. | adopt | | form, text-field |
| 2009-design-fundamentals-46 | Keep working when the network goes down; let the user work offline and save or reconnect later. | adopt | | messages |
| 2009-design-fundamentals-47 | Don't assume hardware: not all keyboards have the same keys. | adopt | Every shortcut has a menu or button route. | accessibility |
| 2009-design-fundamentals-48 | Don't assume the user's locale: dates, times, numbers and addresses vary. | adopt | Use the browser locale for formatting. | writing, form |
| 2009-design-fundamentals-49 | Discover services automatically; never make the user type an IP address. | adopt | | form |
| 2009-design-fundamentals-50 | Respond to screen changes by adjusting window positions and sizes. | adapt | The layout reflows when the window resizes; narrower windows show less. | layout |
| 2009-design-fundamentals-51 | Support the Clipboard, drag and drop, scripting and services to move data in and out. | adopt | | interaction |
| 2009-design-fundamentals-52 | Avoid custom file formats; provide import and export; same format on all platforms; filename extensions. | adopt | Export CSV or JSON from tables. | data-table |
| 2009-design-fundamentals-53 | Store configuration in plain text the user can edit. | adopt | | form |
| 2009-design-fundamentals-54 | Don't break on sleep, wake, network or monitor change; minimise disk access; no program CD. | adapt | Reconnect and refresh data on wake without losing input. | app-shell |
| 2009-design-fundamentals-55 | Don't assume a fixed screen size; keep windows visible when a monitor goes away. | adapt | Popovers and dialogs stay inside the viewport. | layout, popover-dialog |
| 2009-design-fundamentals-56 | Use concrete, familiar metaphors and make them obvious; they need not limit what the computer does. | adopt | | principles |
| 2009-design-fundamentals-57 | Reflect the mental model in window layout, menus, toolbars and panels. | adopt | | principles, app-shell |
| 2009-design-fundamentals-58 | Familiarity: use the model's symbols and terms; use standard components for searching and navigating hierarchies. | adopt | | principles, writing |
| 2009-design-fundamentals-59 | Simplicity: basic components don't compete with optional details for attention. | adopt | | principles |
| 2009-design-fundamentals-60 | Availability: don't hide key features deep in submenus or only in a contextual menu; infrequent tasks go in menus, not main-window controls. | adopt | | menu |
| 2009-design-fundamentals-61 | Discoverability: if it's clickable it must look clickable; no invisible controls. | adopt | | interaction |
| 2009-design-fundamentals-62 | Aqua buttons appear three-dimensional like physical buttons. | leave | superseded by the current HIG: reference/apple-foundations/materials.md; flat with border and state looks. | button |
| 2009-design-fundamentals-63 | Each operation: see the object, select it, act on it. | adopt | | principles |
| 2009-design-fundamentals-64 | Explicit actions: menus list commands for the selection; dimmed or enabled shows validity. | adopt | | menu |
| 2009-design-fundamentals-65 | Implied actions: users must recognise the objects, the manipulation and the consequences. | adopt | Show drop targets and the result before release. | interaction |
| 2009-design-fundamentals-66 | Direct manipulation: the object stays visible and the effect shows at once; support it where users expect it. | adopt | reference/apple-foundations/drag-and-drop.md. | interaction |
| 2009-design-fundamentals-67 | The user initiates and controls actions; computer-led flows only for novices. | adopt | | principles |
| 2009-design-fundamentals-68 | Always warn before accidental data destruction, but let the user proceed. | adopt | | popover-dialog |
| 2009-design-fundamentals-69 | Always show that input was received and is being acted on. | adopt | | interaction, progress |
| 2009-design-fundamentals-70 | If a command can't be carried out, say why and what can be done instead. | adopt | | writing, inline-message |
| 2009-design-fundamentals-71 | Use subtle animation sparingly to show an action happening and relationships (where a window went, what a sheet belongs to). | adopt | reference/apple-foundations/motion.md. | motion |
| 2009-design-fundamentals-72 | For lengthy operations show progress with an estimate ("about a minute remains") and steps ("Copying 30 of 850 files"). | adopt | | progress, writing |
| 2009-design-fundamentals-73 | After 2 seconds without response the system shows a wait cursor; give feedback before then. | adapt | Show a progress state within the motion page's waiting threshold. | motion, progress |
| 2009-design-fundamentals-74 | Error messages name the exact cause and the action to fix it. | adopt | | writing |
| 2009-design-fundamentals-75 | A background process never shows a dialog asking for settings; it brings the foreground application forward. | adapt | Background jobs report through a toast or banner in the app, never a dialog. | messages |
| 2009-design-fundamentals-76 | Consistent with platform standards: reserved and recommended shortcuts for their purposes. | adopt | | accessibility, menu |
| 2009-design-fundamentals-77 | Consistent within itself: terms, icons, concept presentation and control placement. | adopt | | principles, writing, icons |
| 2009-design-fundamentals-78 | Consistent with earlier versions: terms and concepts unchanged. | adopt | | writing |
| 2009-design-fundamentals-79 | Consistent with expectations: no extraneous features. | adopt | | principles |
| 2009-design-fundamentals-80 | WYSIWYG: no significant difference between screen and output; show changes at once; preview if needed. | adopt | | principles |
| 2009-design-fundamentals-81 | Commands in toolbars or contextual menus also appear in a persistent menu. | adapt | Every toolbar or context command also has a home in a visible menu or page control. | menu |
| 2009-design-fundamentals-82 | Make most actions reversible; give Undo and Revert to Saved. | adopt | | principles |
| 2009-design-fundamentals-83 | Warn before irreversible loss; frequent alerts point to design flaws. | adopt | reference/apple-foundations/feedback.md. | popover-dialog |
| 2009-design-fundamentals-84 | Anticipate problems and warn of side effects. | adopt | | messages |
| 2009-design-fundamentals-85 | A clear, finite set of objects and actions; a command that doesn't apply is dimmed, not omitted. | adopt | | menu, interaction |
| 2009-design-fundamentals-86 | Preserve user settings such as window and pane sizes until the user changes them. | adopt | Pane widths, sort and filters persist. | app-shell |
| 2009-design-fundamentals-87 | Information well organised; pleasant even when viewed for a long time. | adopt | | principles |
| 2009-design-fundamentals-88 | Keep graphics simple and use them only when they enhance usability; don't overload windows with icons or buttons; no arbitrary symbols. | adopt | | icons, principles |
| 2009-design-fundamentals-89 | Font size and type consistent within a window. | adopt | Use the named text styles only. | text-styles |
| 2009-design-fundamentals-90 | Control size consistent within a window; don't mix small and standard controls. | adopt | One density per view. | layout |
| 2009-design-fundamentals-91 | Text anti-aliased; icons at highest quality. | adopt | | icons, typography |
| 2009-design-fundamentals-92 | Checkboxes for multiple choices, never mutually exclusive ones. | adopt | | checkbox-radio |
| 2009-design-fundamentals-93 | Push buttons for immediate commands; never use a push button to open a pop-up menu or as a tab; never use bevel buttons as tabs. | adopt | Tabs use the tabs component; a menu opens from a menu button. | button, tabs |
| 2009-design-fundamentals-94 | Let users do anything at any time; avoid modes that lock them in. | adopt | | principles |
| 2009-design-fundamentals-95 | Drawers and sheets replace application-modal dialogs. | adapt | Side panes and dialogs scoped to their view; reference/apple-foundations/modality.md. | popover-dialog, app-shell |
| 2009-design-fundamentals-96 | Acceptable modes: short-term held modes, alerts (few), installers and assistants. | adopt | | principles |
| 2009-design-fundamentals-97 | Other modes only if they emulate a real modal situation, change only attributes, or visibly block the rest. | adopt | | principles |
| 2009-design-fundamentals-98 | A mode has a clear visual indicator and is easy to enter and leave (pointer shape, segmented control). | adopt | | interaction, tabs |
| 2009-design-fundamentals-99 | The more complex the task, the simpler and more focused the interface. | adopt | | principles |
| 2009-design-fundamentals-100 | Progressive disclosure with disclosure triangles. | leave | Dawid's rule: no chevrons for expand and collapse; a header click or a labelled button. | panel |
| 2009-design-fundamentals-101 | Inspector windows move extra information and settings into a hideable window. | adapt | The side pane. | app-shell |
| 2009-design-fundamentals-102 | Preferences let novices and experts fit the application to their needs. | adopt | | form |
| 2009-design-fundamentals-103 | Build in worldwide compatibility from the start; make visible elements localisable. | adopt | | writing |
| 2009-design-fundamentals-104 | Images and symbols may offend or not be understood elsewhere; avoid seasons, holidays and calendar events or make them localisable. | adopt | | images, icons |
| 2009-design-fundamentals-105 | Support other calendars and address formats; let the system format dates, times and numbers. | adopt | | writing, form |
| 2009-design-fundamentals-106 | Avoid colloquialisms and nonstandard syntax. | adopt | | writing |
| 2009-design-fundamentals-107 | Allow for text growing up to 50 percent in translation. | adopt | Labels never truncate at fixed widths. | writing, layout |
| 2009-design-fundamentals-108 | Use complete sentences in strings; never concatenate strings into sentences. | adopt | | writing |
| 2009-design-fundamentals-109 | Text isn't always left-to-right; right-to-left text is right-aligned, in controls too. | adopt | reference/apple-foundations/right-to-left.md. | layout |
| 2009-design-fundamentals-110 | Text may be spoken by a screen reader. | adopt | | accessibility |
| 2009-design-fundamentals-111 | Don't assume a font is present. | adopt | Font stacks with fallbacks. | typography |
| 2009-design-fundamentals-112 | Keep user-visible text in resources separate from code. | adopt | | writing |
| 2009-design-fundamentals-113 | Lay out by logical, not visual, position; important objects at upper left, mirrored for right-to-left. | adopt | Logical CSS properties. | layout |
| 2009-design-fundamentals-114 | Build in accessibility from the start; don't let an accommodation burden others. | adopt | | accessibility |
| 2009-design-fundamentals-115 | Never override system accessibility features or user preferences, such as full keyboard use. | adopt | | accessibility |
| 2009-design-fundamentals-116 | Support high contrast and different text sizes; follow spacing and alignment rules for low vision. | adopt | | accessibility |
| 2009-design-fundamentals-117 | Test with a screen reader (VoiceOver). | adopt | | accessibility |
| 2009-design-fundamentals-118 | Never rely solely on colour; colour coding is redundant to text, position or highlighting. | adopt | Status is icon, word and colour. | accessibility, status-label |
| 2009-design-fundamentals-119 | Let users choose colours for information. | adopt | | colour |
| 2009-design-fundamentals-120 | Never rely solely on sound; give a visual cue. | adopt | | accessibility |
| 2009-design-fundamentals-121 | Don't override keyboard navigation settings or shortcuts of assistive technologies. | adopt | | accessibility |
| 2009-design-fundamentals-122 | Hardware: activity lights, amplification jacks, no latches. | leave | outside the desktop-only scope; hardware. | accessibility |
| 2009-design-fundamentals-123 | Extend the interface only when standard elements can't meet the need. | adopt | | principles |
| 2009-design-fundamentals-124 | Don't copy other platforms' elements or behaviours. | adapt | Follow Apple's desktop conventions; web platform conventions (links, browser keys) also hold. | principles |
| 2009-design-fundamentals-125 | Start extensions from the existing look and feel; users expect a clicked button to highlight and act at once. | adopt | | interaction, button |
| 2009-design-fundamentals-126 | Never give an existing element a new behaviour; a new behaviour needs a new element. | adopt | | principles |
| 2009-design-fundamentals-127 | Create new elements cautiously, only when combinations of existing ones fail, and usability-test them. | adopt | | principles |
| 2009-design-fundamentals-128 | Prioritise in three layers: minimum requirements, features users expect, differentiation. | adopt | | principles |
| 2009-design-fundamentals-129 | Respect the single menu bar; no menu bars in windows. | leave | outside the desktop-only scope; the system's apps draw their own top bar, not the OS menu bar. | top-bar |
| 2009-design-fundamentals-130 | Respect the Dock; follow window rules; put files in proper locations. | leave | outside the desktop-only scope; OS window and file environment. | app-shell |
| 2009-design-fundamentals-131 | Use standard controls and support their prescribed behaviours; custom controls only in very rare cases. | adopt | | principles |
| 2009-design-fundamentals-132 | Never override system-reserved shortcuts; implement recommended ones (Command-S always means Save). | adopt | | accessibility, menu |
| 2009-design-fundamentals-133 | Support the Clipboard: Cut, Copy and Paste. | adopt | | interaction |
| 2009-design-fundamentals-134 | Communicate effectively: errors, feedback on commands and lengthy tasks, status. | adopt | | messages, progress |
| 2009-design-fundamentals-135 | Bundles and drag-and-drop installation. | leave | outside the desktop-only scope; installation. | principles |
| 2009-design-fundamentals-136 | Beautiful, realistic, photo-illustrative icons. | leave | superseded by the current HIG: reference/apple-foundations/icons.md; the system's icons are drawn line icons. | icons |
| 2009-design-fundamentals-137 | Comply with layout guidelines: uncluttered windows with conveniently placed controls. | adopt | | layout |
| 2009-design-fundamentals-138 | Provide user assistance through the standard help mechanisms and help tags. | adapt | Tooltips and in-context help; reference/apple-foundations/offering-help.md. | tooltip |
| 2009-design-fundamentals-139 | Support drag and drop, with keyboard alternatives. | adopt | | interaction, accessibility |
| 2009-design-fundamentals-140 | If modes are needed, show the current status and make entry and exit easy. | adopt | | interaction |
| 2009-design-fundamentals-141 | Spotlight importers and fast user switching. | leave | outside the desktop-only scope; OS services. | principles |
| 2009-design-fundamentals-142 | Perceived performance is processing speed plus response speed; respond quickly and report progress. | adopt | | progress, motion |
| 2009-design-fundamentals-143 | Guard against data loss; warn about risks and offer alternatives; behave predictably. | adopt | | messages |
| 2009-design-fundamentals-144 | Surprise and delight: anticipate needs; mirror the users' workflow in terminology, layout, menus and toolbars. | adopt | | principles |
