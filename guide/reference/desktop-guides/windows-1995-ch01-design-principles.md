---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: The Windows Interface Guidelines for Software Design: Chapter 1 Design Principles and Methodology
document: windows-1995
chapters:
  - Chapter 1 Design Principles and Methodology
source: https://aresluna.org/ui-style-guides/Windows/The%20Windows%20Interface%20Guidelines%20for%20Software%20Design%20(1995).pdf
pages: PDF pages 25-38 (printed pages 1-16)
read: in full
---

# Chapter 1 Design Principles and Methodology (Windows 1995)

## What it covers
The chapter sets out the seven principles Windows is built on and the user-centred process for applying them. Sections in order: User-Centered Design Principles (User in Control, Directness, Consistency, Forgiveness, Feedback, Aesthetics, Simplicity), Design Methodology (A Balanced Design Team, The Design Cycle with Design, Prototype, Test, Iterate; Usability Assessment in the Design Process with testing and other techniques), Understanding Users, and Design Tradeoffs. Real title: Design Principles and Methodology.

## Principles
- User in control: the user should feel in control of the software, not controlled by it; the user initiates actions.
- Directness: users should manipulate representations of information directly and see how their actions affect objects; visible choices lower mental workload.
- Metaphors are a cognitive bridge, not an end in themselves; they support recognition over recollection.
- Consistency: within a product, with the operating environment, and with the metaphors used.
- Forgiveness: let users explore and learn by trial and error; offer only appropriate choices, warn about damage, and make actions reversible or recoverable.
- Feedback: always confirm a user's action, timely and close to the point of interaction.
- Aesthetics: every visual element competes for attention; provide a pleasant environment that aids understanding.
- Simplicity: simple, not simplistic; balance functionality against simplicity, and use progressive disclosure.
- Effective design is more than rules; it needs a user-centred attitude and a methodology applied early and throughout.

## Rules and values
### User-Centered Design Principles
- These are the principles on which Windows and the guidelines are based.

### User in Control
- The user initiates actions, not the computer or software; the user plays an active, not reactive, role.
- Automation may be used, but implement it so the user can choose or control it.
- Users have widely varying skills and preferences, so they must be able to personalise aspects of the interface.
- Software should reflect user settings for system properties such as colour, fonts and other options.
- Software should be as interactive and responsive as possible.
- Avoid modes whenever possible. A mode is a state that excludes general interaction or limits the user to specific interactions.
- When a mode is the only or best alternative (for example selecting a tool in a drawing program), make the mode obvious, visible, the result of an explicit user choice, and easy to cancel.

### Directness
- Design so users can directly manipulate software representations of information (dragging an object to move it, navigating to a location in a document); users should see how actions affect objects on screen.
- Visibility of information and choices reduces mental workload; users recognise a command more easily than they recall its syntax.
- Familiar metaphors give a direct and intuitive interface and let users transfer knowledge.
- A computer implementation need not be limited to its real-world counterpart (a desktop folder can hold printers, calculators and other folders and can be re-sorted).
- Metaphors support recognition rather than recollection.

### Consistency
- Consistency lets users transfer knowledge, learn faster and focus on tasks; it makes the interface familiar and predictable.
- It applies to names of commands, visual presentation of information and operational behaviour.
- Consistency within a product: present common functions with a consistent set of commands and interfaces; do not make Copy act immediately in one place and open a destination dialog in another; use the same command for functions that seem similar to the user.
- Consistency within the operating environment: keep a high level of consistency with the interaction and interface conventions Windows provides.
- Consistency with metaphors: if a behaviour suits a different object than the metaphor implies, users struggle to associate it (an incinerator implies different recoverability than a wastebasket).

### Forgiveness
- An effective interface allows interactive discovery: it provides only appropriate sets of choices, warns users about situations that may damage the system or data, or better, makes actions reversible or recoverable.
- Users make physical mistakes (pointing at the wrong command or data) and mental ones (a wrong decision about what to select).
- Avoid situations likely to result in errors; accommodate user errors and make recovery easy.

### Feedback
- Always provide feedback for a user's actions: visual, and sometimes audio, cues with every interaction, confirming the software is responding and distinguishing the nature of the action.
- Feedback should be timely and presented as close to the point of interaction as possible.
- While the computer is processing, show the state of the process and how to cancel it if cancelling is possible.
- A "dead" screen unresponsive to input is the worst case; a typical user tolerates only a few seconds of an unresponsive interface.
- Match the type of feedback to the task: pointer changes or a status bar message for simple information; a message box for more complex feedback.

### Aesthetics
- Visual attributes give impressions and cues about the interaction behaviour of objects.
- Every visual element on screen competes for the user's attention.
- Provide a pleasant environment that clearly contributes to understanding the information; a graphic or visual designer may help.

### Simplicity
- An interface should be simple (not simplistic), easy to learn, easy to use, and give access to all functionality.
- Maximising functionality and keeping simplicity work against each other; balance them.
- Reduce the presentation of information to the minimum needed; avoid wordy command names or messages.
- Use natural mappings and semantics; arrangement and presentation affect meaning and association.
- Use progressive disclosure: show information only at the appropriate time (a menu shows choices on click; dialog boxes reduce the number of menu options).
- Progressive disclosure must not use unconventional techniques such as requiring a modifier key as the only way to reach basic functions, or forcing a longer sequence of hierarchical interaction.

### Design Methodology
- Effective design needs a user-centred attitude and methodology, early planning of the interface and continued work through development.

### A Balanced Design Team
- Balance disciplines and skills: development, visual design, writing, human factors, usability assessment; use a team of specialists because one person rarely has them all.
- Make sure the team can work and communicate together; close proximity or a common work area helps.

### The Design Cycle
- The phases are designing, prototyping, testing and iterating.

### Design
- Initial design work is the most critical; a flawed foundation is hard to correct later.
- Define objectives and features, and understand users and their tasks, intentions and goals.
- Understand background (age, gender, expertise, experience level, physical limitations, special needs), work environment (equipment, social and cultural influences, physical surroundings) and current task organisation (steps, dependencies, redundant activities, output objective). An order-entry system and an information kiosk have very different users and requirements.
- Define a conceptual framework / design model that fits the user's conceptual view of the tasks; consider the basic organisation and kinds of metaphor; observing users at their tasks can suggest metaphors.
- Document the design in writing: it is a reference and a communication tool and reveals gaps.

### Prototype
- Prototype basic aspects once the design model exists: pencil-and-paper models, storyboards (comic-book-like sketch sequences), animation, or operational software.
- A prototype communicates the design, helps define task flow and visualise the design, and is a low-cost way to get user input early.
- The type depends on the goal (functionality, task flow, interface, operation, documentation): pen and paper or storyboards for task organisation and concepts; operational prototypes for the mechanics of interaction.
- Choose breadth or depth: broad prototypes include more features to learn how users react to concepts and organisation; depth-oriented prototypes include more detail for a given feature or task.

### Test
- Involve users in the design process. Usability testing assesses how well the interface fits user needs and expectations; it differs from quality-assurance testing, which finds programming defects.
- Reasons to test: look for problems in a proposed design; compare two or more designs on a specific task.
- Usability testing yields efficiency and success-or-failure data, plus perceptions, satisfaction, questions and problems.
- Use participants who fit the target audience; fellow developers rarely share customers' experience.

### Iterate
- Repeat the process with what was learned: rework the design, reprototype, retest, until satisfied.
- Substitute the real application for prototypes as code becomes available, but do not wait for code before testing: late changes are hard to make and may affect the delivery schedule.

### Usability Assessment in the Design Process
- Begin usability assessment early to learn how users do their work, and roll findings into the design; continue through concept analysis and later task testing. Apply it early and often.
- Include the user's entire experience: all components of the product, not only the screen or documentation.

### Usability Testing Techniques
- Techniques range from sound-proofed labs with one-way mirrors to an office or conference room, tape recorder, stopwatch and notepad.
- Quick iterative tests with a small, well-targeted sample of 6-10 participants can identify 80 to 90 percent of most design problems.
- Begin by defining the target audience and test goals; focus on tasks, not features; run a pilot test first to debug the tasks, scenarios, prototype and equipment.
- Provide an environment comparable to the target setting (usually quiet and distraction-free); put participants at ease; explain the process and equipment; state that the software, not the participant, is being tested.
- Allow reasonable time to work through difficulty; avoid interrupting; if intervening, give general hints before specific advice; less intervention usually yields better results; record the techniques and search patterns users employ and the number and type of hints given.
- Ask subjects to think aloud; record task times and problems; optionally follow with a questionnaire.
- Record with a portable tape recorder or, better, video; basing conclusions on one subject is risky; recording allows comparison and team review.
- Involve the whole design team in observing and reviewing; otherwise make recordings available to the team.

### Other Assessment Techniques
- Focus groups (a moderator directs discussion) generate or try out ideas.
- Demonstrations or "walkthroughs" take the user through sample scenarios and ask for impressions.
- "Wizard of Oz": a testing specialist simulates the interface's interaction.
- The latter techniques often need a trained, experienced test coordinator.

### Understanding Users
- Beginning users often have difficulty with the mouse: dragging needs sustained pressure and correct targeting; double-clicking is not two separate clicks, and timing is hard; they may overgeneralise and double-click everything. Do not make double-clicking and dragging the only ways to do basic tasks; allow single-click operation.
- Beginning users have difficulty with window management; they may not realise overlapping windows are a 3D space and assume a hidden window no longer exists.
- Beginning users have difficulty with file management; files and folders nested more than two levels are harder to understand.
- Intermediate users may understand hierarchies but struggle with moving and copying files, because most of their file experience is inside applications.
- Advanced users want efficiency: provide efficiency without adding complexity for less experienced users (shortcut methods help); they may depend on particular interfaces and find large rearrangement hard.
- To reach the widest audience, include international users and users with disabilities in planning and design.

### Design Tradeoffs
- Marketing or comparative evaluations may push for a minimal design process or extra features; there is no simple equation for when a tradeoff is right. Consider:
- Every added feature can affect performance, complexity, stability, maintenance and support costs.
- Design problems are harder to fix after release because users adapt to or depend on a peculiarity.
- Simplicity is not simplistic; making something simple often takes a good deal of work and code.
- A feature that is a small code extension may not have a proportional effect on the interface (extending single-object selection to multiple objects could make the frequent simple task harder).

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| w95-01-01 | The user initiates actions; automation is allowed only if the user can choose or control it. | adopt | | principles, interaction |
| w95-01-02 | Let users personalise the interface and reflect their system settings for colour, fonts and options. | adapt | Respect the operating system's text size and reduced-motion settings; light theme only, so no theme switch. | principles, accessibility |
| w95-01-03 | Keep the software as interactive and responsive as possible. | adopt | | principles, interaction |
| w95-01-04 | Avoid modes; where one is needed, make it obvious, visible, explicitly chosen and easy to cancel. | adopt | A tool mode shows a pressed state on its button and a status line naming it; Escape cancels. | principles, interaction, button |
| w95-01-05 | Let users manipulate representations of information directly and see the effect of each action. | adopt | | principles, interaction |
| w95-01-06 | Show choices instead of requiring users to recall command syntax. | adopt | Menus and buttons list options; no command line as the only route. | principles, menu |
| w95-01-07 | Use familiar metaphors as a bridge only; do not limit the design to the real-world counterpart. | adopt | | principles |
| w95-01-08 | Keep consistency in command names, visual presentation and behaviour within the product. | adopt | One component and one command name per job. | principles, interaction |
| w95-01-09 | Use the same command for functions that seem similar to the user; never let one command act immediately in one place and ask for input in another. | adopt | | principles, interaction |
| w95-01-10 | Stay consistent with the operating environment's conventions. | adapt | Follow Apple's desktop conventions, which this guide ranks first, over Windows ones. | principles, interaction |
| w95-01-11 | Choose metaphors whose behaviour matches the object (a wastebasket implies recovery). | adopt | | principles, icons |
| w95-01-12 | Let users explore: offer only appropriate choices, warn about damage, and make actions reversible or recoverable. | adopt | | principles, interaction, messages |
| w95-01-13 | Avoid situations likely to cause errors and make recovery from mistakes easy. | adopt | | principles, interaction |
| w95-01-14 | Give feedback for every user action, visual and sometimes audio, confirming the software responded. | adopt | Visual feedback only; audio is optional and never the sole cue. | principles, interaction |
| w95-01-15 | Place feedback as close to the point of interaction as possible and make it timely. | adopt | | principles, interaction |
| w95-01-16 | During processing show the state of the process and how to cancel it; never leave an unresponsive screen. | adopt | A progress element with a Cancel button; the page stays responsive. | progress, interaction |
| w95-01-17 | Match feedback to the task: pointer or status text for simple information, a message for complex feedback. | adopt | | inline-message, messages |
| w95-01-18 | Every visual element competes for attention; provide a pleasant environment that serves understanding. | adopt | | principles |
| w95-01-19 | Keep the interface simple, not simplistic, while giving access to all functionality. | adopt | | principles |
| w95-01-20 | Reduce information to the minimum needed; avoid wordy command names and messages. | adopt | | principles, writing |
| w95-01-21 | Use natural mappings and semantics; arrangement and presentation carry meaning. | adopt | | principles, layout |
| w95-01-22 | Use progressive disclosure, but never hide basic functions behind a modifier key or a longer hierarchy. | adopt | Dialogs and panels hold rarely used options; basic actions stay one click away. | principles, interaction |
| w95-01-23 | Build the team across development, visual design, writing, human factors and usability assessment, working in close contact. | adapt | Stated as process guidance on the principles page: a page is designed, written and reviewed by people across design, writing and engineering. | principles |
| w95-01-24 | Follow a design cycle of designing, prototyping, testing and iterating; document the design in writing. | adapt | Stated as process guidance on the principles page: design, prototype, test and iterate; write the design down. | principles |
| w95-01-25 | Define who the users are (background, environment, current task organisation) before designing; observe them at their tasks. | adapt | Stated as process guidance on the principles page: know who uses the page and watch them at their task before designing it. | principles |
| w95-01-26 | Prototype early (paper, storyboards, animation, working software), breadth first for concepts, depth for one task. | adapt | Stated as process guidance on the principles page: prototype early, breadth first for a concept and depth for one task. | principles |
| w95-01-27 | Test usability with the target audience, focusing on tasks not features; 6-10 participants find 80 to 90 percent of problems; think aloud; record sessions; pilot first. | adapt | Stated as process guidance on the principles page: test with people who match the users, on tasks not features; six to ten people find most problems. | principles |
| w95-01-28 | Use focus groups, walkthroughs and Wizard of Oz tests where a trained coordinator is available. | adapt | Stated as process guidance on the principles page: walkthroughs and quick mock tests are allowed in place of a formal study. | principles |
| w95-01-29 | Do not make double-clicking or dragging the only way to perform a basic task; allow single clicks. | adopt | Every drag and double-click has a menu or button route. | interaction |
| w95-01-30 | Beginners lose hidden windows and deep folder nesting (more than two levels); keep hierarchies shallow and keep hidden windows reachable. | adopt | Keep navigation depth to two levels where possible; list open windows in a Window menu. | nav-bar, menu |
| w95-01-31 | Give advanced users efficiency through shortcuts without adding complexity for beginners, and do not rearrange familiar interfaces drastically. | adopt | Keyboard shortcuts on menu items; stable positions for controls. | interaction, menu |
| w95-01-32 | Plan for international users and users with disabilities from the start. | adopt | | accessibility |
| w95-01-33 | Weigh every added feature against performance, complexity, stability, maintenance and support; a small code extension can make the frequent simple task harder. | adopt | | principles |
