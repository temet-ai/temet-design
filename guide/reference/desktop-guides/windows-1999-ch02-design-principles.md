---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: "Microsoft Windows User Experience: Chapter 2 Design Principles and Methodology"
document: windows-1999
chapters:
  - "Chapter 2 Design Principles and Methodology"
source: https://aresluna.org/ui-style-guides/Windows/Windows%20User%20Experience%20%E2%80%93%C2%A0Official%20Guidelines%20for%20User%20Interface%20Developers%20and%20Designers%20(1999).pdf
pages: PDF pages 46-61 (printed pages 25-39; the chapter title page is PDF page 47, printed 25)
read: in full
---

# Chapter 2 Design Principles and Methodology (Windows 1999)

## What it covers
The chapter sets out the principles behind the Windows interface and the process used to design it well. Sections in order: User-Centered Design Principles (User in Control, Directness, Consistency, Forgiveness, Feedback, Aesthetics, Simplicity); Design Methodology (A Balanced Design Team, The Design Cycle with Design, Prototype, Test, Iterate, and Usability Assessment in the Design Process); Understanding Users; Design Tradeoffs. The real title is "Design Principles and Methodology".

## Principles
- User in control: the user should always feel in control of the software, not controlled by it.
- Directness: users directly manipulate software representations of information and see how actions affect objects.
- Consistency: users transfer existing knowledge to new tasks and focus on the task.
- Forgiveness: users explore and learn by trial and error; make actions reversible or recoverable.
- Feedback: always provide timely feedback close to the point of interaction.
- Aesthetics: every visual element competes for attention; provide a coherent environment.
- Simplicity: simple, not simplistic; balance functionality against simplicity.
- Effective interface design is more than following rules; it needs a user-centered attitude and process.
- Usability testing assesses fit to user needs, not programming defects.

## Rules and values
### User-Centered Design Principles
Introduction: the principles are those on which Windows and the book's guidelines are based.

### User in Control
- The user, not the computer or software, initiates actions; the user plays an active role. Automation is allowed if the user can choose or control it.
- Users must be able to personalise aspects of the interface; reflect user settings for system properties such as colours, fonts and other options.
- Be as interactive and responsive as possible. Avoid modes; a mode is a state that excludes general interaction or limits the user to specific interactions.
- When a mode is the best or only option (for example selecting a drawing tool), make it obvious, visible, the result of an explicit user choice and easy to cancel.
- Use modeless secondary windows wherever possible.
- Segment processes such as printing so the whole application need not be loaded for an operation.
- Run long processes in the background and keep the foreground interactive (for example, the user can minimise the window while a document prints).

### Directness
- Let users directly manipulate software representations of information (dragging an object, navigating to a location in a document).
- Visible information and choices reduce mental workload; users recognise a command more easily than they recall its syntax.
- Familiar metaphors give a direct, intuitive interface and let users transfer knowledge.
- A computer implementation need not be limited to its real-world counterpart (a Windows folder can hold printers, calculators and other folders, and can be sorted). A metaphor is a cognitive bridge, not an end in itself.
- Metaphors support recognition rather than recollection.

### Consistency
- Consistency applies to command names, visual presentation, operational behaviour and placement of elements on screen and in windows.
- Within an application: present common functions with a consistent set of commands and interfaces. Avoid a Copy command that acts immediately in one place and asks for a typed destination in another. Use the same command for functions that seem similar to the user.
- Within the operating environment: keep a high level of consistency with the interaction and interface conventions of the platform.
- With metaphors: a behaviour characteristic of a different object than the metaphor implies makes learning harder (an incinerator and a wastebasket imply different recovery of discarded objects).

### Forgiveness
- Allow interactive discovery. Offer only appropriate sets of choices; warn about situations that could damage system or data; better, make actions reversible or recoverable.
- Mistakes are physical (pointing at the wrong command) and mental (wrong decision). Avoid situations likely to cause errors; accommodate errors and make recovery easy.

### Feedback
- Always provide feedback for a user's actions. Good feedback confirms the software is responding and shows the nature of the action.
- Effective feedback is timely and presented as close to the point of interaction as possible.
- During processing, show the state of the process and how to cancel it if cancelling is possible.
- A dead, unresponsive screen is the worst; a typical user tolerates only a few seconds of an unresponsive interface.
- Match the type of feedback to the task: pointer changes or a status bar message for simple information; a progress control or message box for complex feedback.

### Aesthetics
- Visual attributes give impressions and cues about interactive behaviour.
- Every visual element potentially competes for the user's attention; provide a coherent environment that contributes to understanding.
- A graphics or visual designer's skills are valuable.

### Simplicity
- Simple, easy to learn, easy to use, and still giving access to all functionality; maximising functionality and keeping simplicity work against each other, so balance them.
- Reduce information to the minimum needed to communicate; avoid wordy command names and messages.
- Use natural mappings and semantics; arrangement and presentation affect meaning.
- Familiar things seem simpler; draw on users' existing knowledge.
- Use progressive disclosure: show information only at the appropriate time (menus for lists of actions, dialogs for sets of options).
- Progressive disclosure does not mean unconventional reveal techniques such as requiring a modifier key as the only way to reach basic functions, or forcing a longer hierarchical sequence.

### Design Methodology
- Effective design needs early planning of the interface and continued work throughout development.

### A Balanced Design Team
- Balance disciplines: development, visual design, writing, human factors, usability assessment. Create a team of specialists.
- Ensure the team can work and communicate together; close proximity or a common area helps.

### The Design Cycle
- Phases: designing, prototyping, testing, iterating.

#### Design
- The initial design work is the most critical; flawed foundations are hard to fix later.
- Define objectives and features and understand users: background (age, gender, expertise, experience level, physical limitations, special needs); work environment (equipment, social and cultural influences, physical surroundings); current task organisation (steps, dependencies, redundant activities, output objective).
- Define a conceptual framework and a design model that fits the user's conceptual view of the tasks; consider organisation and metaphors; observe users at their current tasks.
- Document the design in writing; it becomes a reference and reveals gaps.

#### Prototype
- Prototype forms: pencil-and-paper models; storyboards (comic-book-like sketches of a process); animation (movie-like simulations); operational software using a prototyping or standard development tool.
- A prototype communicates the design, defines task flow, helps visualise and gives low-cost user input, especially early.
- Choose the type by goal: paper or storyboards for task organisation and concepts; operational prototypes for the mechanics of interaction.
- Choose breadth (many features, to see reactions to concepts and organisation) or depth (more detail for a given feature or task).

#### Test
- Usability testing differs from quality assurance: it assesses fit to user needs and expectations.
- Reasons: look for problems in a proposed design; compare two or more designs for a task.
- It yields task efficiency and success data, plus perceptions, satisfaction, questions and problems.
- Use participants who fit the target audience profile; developers rarely share customers' experience.

#### Iterate
- Repeat the process with what was learned. Plan at least one full iteration of the design and put it in the schedule up front.
- Substitute the actual application for prototypes as code becomes available, but do not delay design waiting for code; late changes are hard to make.

### Usability Assessment in the Design Process
- Begin in the early stages to gather data on how users work; continue to analyse concepts, and later to test specific tasks. Assess early and often.
- Allocate schedule time to address issues; do not assume results will confirm the design.
- Evaluate how individual features integrate into the whole; include all components; consider the user's entire experience.
- Define a list of the top twenty most important and frequent tasks and test them regularly: on the previous version as a baseline, then at each preliminary and final release.

#### Usability Testing Techniques
- Even a simple office or conference room, tape recorder, stopwatch and notepad bring benefits. Quick iterative tests with a small, well-targeted sample of six to ten participants identify most design problems.
- Define target audience and test goals; focus on tasks, not features; do a dry run of the environment, task scenarios, prototype and equipment.
- Test in a quiet location free from distractions; make participants comfortable; explain the process and equipment; state that the software is tested, not them.
- Give reasonable time on difficult situations; generally do not interrupt; if needed, give general hints before specific advice; less intervention usually yields better results. Record the search patterns users use and the number and type of hints.
- Ask participants to think aloud; record task time and problems; optionally follow up with a questionnaire.
- Record with a tape recorder or better a video camera; basing conclusions on a single participant is risky; recordings allow comparison and team review.
- Involve all design team members in observing and reviewing; otherwise share recordings.

#### Other Assessment Techniques
- Focus groups (moderated discussion of a task or design) generate or try out ideas.
- Demonstrations or walk-throughs take the user through sample scenarios and ask impressions.
- "Wizard of Oz": a testing specialist simulates the interface's interaction. The latter techniques often need a trained and experienced test coordinator.

### Understanding Users
- Beginning users often have difficulty with the mouse: dragging needs continued pressure and correct targeting; double-clicking is not two single clicks and beginners mishandle the timing or double-click everything. Make double-clicking and dragging not the only way to do basic tasks; allow single-click operation and keyboard operation.
- Beginning users have difficulty with window management; they do not realise overlapping windows are a three-dimensional space and may assume a hidden window no longer exists.
- Beginning users have difficulty with file management; files and folders nested more than two levels deep are harder to understand.
- Intermediate users understand file hierarchies but have difficulty moving and copying files, because most experience comes from within an application.
- Advanced users want efficiency; provide it without adding complexity for less-experienced users; shortcuts help. They may depend on particular interfaces and struggle with significant rearrangement.
- Include international users and users with disabilities in planning and design cycles.

### Design Tradeoffs
- Marketing and comparative evaluations can force a minimal design process or extra features.
- Every additional feature potentially affects performance, complexity, stability, maintenance and support costs.
- It is harder to fix a design problem after release, because users adapt or depend on a peculiarity.
- Simplicity is not simplistic; making something simple to use often needs much code and work.
- A feature easily added by a small code extension does not necessarily improve the interface (extending single-object selection to multiple selection could make the frequent simple task harder).

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| w99-02-01 | The user, not the software, initiates actions; automation must be user-controllable. | adopt | | principles, interaction |
| w99-02-02 | Let users personalise the interface and reflect their system settings (colours, fonts). | adapt | Honour operating-system text size and contrast preferences; no user colour themes (light theme only). | principles, accessibility |
| w99-02-03 | Be interactive and responsive; avoid modes. | adopt | | principles, interaction |
| w99-02-04 | When a mode is needed it is obvious, visible, an explicit user choice and easy to cancel. | adopt | Active tool or mode has a selected state in the control and a visible exit. | interaction, button |
| w99-02-05 | Use modeless secondary windows wherever possible. | adapt | Prefer panels and popovers over modal dialogs; modal only when the task cannot continue otherwise, per reference/apple-foundations/modality.md. | popover-dialog, panel |
| w99-02-06 | Run long processes in the background and keep the foreground interactive. | adopt | Progress shown in place; the page stays usable; the user can leave and return. | progress, interaction |
| w99-02-07 | Segment processes so the whole application need not load to perform an operation. | leave | outside the desktop-only scope: application loading and process architecture. | - |
| w99-02-08 | Let users directly manipulate representations of information and see the effect of their actions. | adopt | | interaction |
| w99-02-09 | Visible information and choices reduce mental workload; favour recognition over recall. | adopt | | principles, menu |
| w99-02-10 | Use familiar metaphors as a bridge, not an end; extend them beyond the real-world counterpart. | adopt | | principles, icons |
| w99-02-11 | Be consistent in command names, visual presentation, behaviour and placement within the application. | adopt | | principles, layout |
| w99-02-12 | Use the same command for functions that seem similar to the user; never let one command act immediately in one place and ask for input in another. | adopt | | interaction, menu |
| w99-02-13 | Keep consistency with the operating environment's conventions. | adapt | Follow Apple's conventions first, then this guide's; see reference/apple-foundations. | principles |
| w99-02-14 | A behaviour must match the metaphor (an incinerator versus a wastebasket imply different recovery). | adopt | Label and icon of delete, archive and trash match what recovery exists. | icons, writing |
| w99-02-15 | Allow discovery by trial; offer only appropriate choices; warn before damage; prefer reversible and recoverable actions. | adopt | Undo and soft-delete before confirmation dialogs, per reference/apple-foundations/undo-and-redo.md. | principles, interaction, messages |
| w99-02-16 | Avoid situations likely to cause errors and make recovery easy. | adopt | | principles, form |
| w99-02-17 | Always give feedback for a user's action, timely and close to the point of interaction. | adopt | | principles, interaction, motion |
| w99-02-18 | During processing, show the state and how to cancel; never a dead screen; users tolerate only a few seconds of unresponsiveness. | adopt | Progress or busy state after a short delay, with Cancel when cancelling is possible. | progress |
| w99-02-19 | Match feedback type to task: pointer change or status bar message for simple, progress control or message box for complex. | adapt | Hover and focus states or inline status for simple; progress component or message for complex; no status bar. | progress, inline-message, messages |
| w99-02-20 | Every visual element competes for attention; keep a coherent environment. | adopt | | principles, elevation, colour |
| w99-02-21 | Bring in graphics or visual design skills. | adapt | Stated as process guidance on the principles page: visual design skill is part of every page's review. | principles |
| w99-02-22 | Keep interfaces simple but give access to all functionality; balance the two. | adopt | | principles |
| w99-02-23 | Reduce information to the minimum needed; avoid wordy command names and messages. | adopt | | writing, principles |
| w99-02-24 | Use natural mappings and semantics; arrangement and presentation carry meaning. | adopt | | layout, principles |
| w99-02-25 | Use progressive disclosure: menus for actions, dialogs for option sets; show information at the appropriate time. | adopt | | principles, menu, popover-dialog |
| w99-02-26 | Do not make a modifier key the only way to reach a basic function, nor force a longer hierarchical sequence. | adopt | | interaction, accessibility |
| w99-02-27 | Balance the design team across development, visual design, writing, human factors and usability. | adapt | Stated as process guidance on the principles page: a page is designed, written and reviewed by people across design, writing and engineering. | principles |
| w99-02-28 | Work in phases: design, prototype, test, iterate; plan at least one full iteration. | adapt | Stated as process guidance on the principles page: design, prototype, test and iterate, at least once. | principles |
| w99-02-29 | Understand users' background, work environment and current task organisation before designing. | adopt | Page writers state the user and task each pattern serves. | principles, overview |
| w99-02-30 | Write the design down; observe users to find metaphors. | adapt | Stated as process guidance on the principles page: write the design down; watch users to find the right metaphor. | principles |
| w99-02-31 | Choose the prototype type by goal (paper for task organisation, operational for interaction mechanics; breadth versus depth). | leave | outside the desktop-only scope: prototyping method. | - |
| w99-02-32 | Test usability with participants who match the target audience; six to ten participants find most problems; focus on tasks, think aloud, record. | adapt | Stated as process guidance on the principles page: test with people who match the users, on tasks not features; six to ten people find most problems. | principles |
| w99-02-33 | Test the top twenty frequent tasks on every release, with the previous version as a baseline. | adapt | Stated as process guidance on the principles page: re-test the most frequent tasks on each release against the previous one. | principles |
| w99-02-34 | Beginners struggle with double-click and drag: offer single-click and keyboard alternatives for basic tasks. | adopt | Every double-click or drag action has a click, menu or keyboard route. | interaction, accessibility |
| w99-02-35 | Beginners lose hidden overlapping windows; file hierarchies deeper than two levels are hard to grasp. | adapt | Show every open item in a list or tab strip; keep hierarchies shallow, with breadcrumbs when deep. | nav-bar, tabs |
| w99-02-36 | Give advanced users shortcuts without adding complexity for beginners; they depend on familiar interfaces, so avoid rearranging them. | adopt | Shortcuts and key hints in menus; layouts stay stable. | menu, interaction |
| w99-02-37 | Include international users and users with disabilities in planning and design. | adopt | | accessibility, principles |
| w99-02-38 | Weigh each extra feature's cost (performance, complexity, stability, maintenance, support); post-release design faults are harder to fix. | adopt | A new component or variant needs a stated need before entering the system. | principles |
| w99-02-39 | A feature easily added in code does not necessarily improve the interface (multiple selection can hurt single selection). | adopt | | principles, interaction |
