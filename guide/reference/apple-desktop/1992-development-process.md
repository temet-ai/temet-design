---
session_id:
  - 0324ba22-5562-49e1-9882-8a51a75e26ba
title: "Macintosh Human Interface Guidelines (1992): Human Interface Design and the Development Process"
document: Macintosh Human Interface Guidelines (1992)
source: https://aresluna.org/ui-style-guides/Apple%20historic/Macintosh%20Human%20Interface%20Guidelines%20%281992%29.pdf
pdf_pages: "57-72"
printed_pages: "33-48"
chapters: [Human Interface Design and the Development Process]
read: in full
guide_pages: [principles, form, popover-dialog, button, motion, tool-page, interaction, select, menu, writing, icons]
---

# Macintosh Human Interface Guidelines (1992): Human Interface Design and the Development Process

## Chapter structure

Chapter 3 closes Part One. Sections in order: Design Decisions (Features Inspired by Market Pressures, Feature
Cascade, The 80 Percent Solution); Managing Complexity (Using Progressive Disclosure, Implementing Preferences);
Extending the Interface (When to Go Beyond the Guidelines, Build on the Existing Interface, Don't Assign New Behaviors
to Existing Objects, Create a New Interface Element Cautiously); Involving Users in the Design Process (Define Your
Audience, Analyze Tasks, Build Prototypes, Observe Users, Ten Steps for Conducting a User Observation). Four figures:
an expanding dialog with More Choices (3-1), the directions a window can expand (3-2), an incorrect subpalette
indicator using an ellipsis (3-3) and a better one using a right-pointing triangle (3-4). Rules are prose, one
bulleted list of feature costs, and a numbered ten-step procedure with sample sentences to read to participants. PDF
pages 71-72 are the Part Two opener and a blank page.

## Rules

### Human Interface Design and the Development Process

#### Design Decisions

- Weigh each feature's costs, not all financial, against its benefits. Every feature makes the application larger,
  slower and more complex; takes time from refining existing features; is harder to document; adds possible user
  errors; and can affect existing features.

#### Features Inspired by Market Pressures

- Keep users' interests foremost. Market pressure and reviewers' feature counts push developers to add features they
  can't develop fully.

#### Feature Cascade

- Add a feature only if its benefit outweighs the development effort, size and speed it costs. Stick to the
  application's original intent; watch for feature cascade, which reduces effectiveness and adds complexity.

#### The 80 Percent Solution

- The design meets the needs of at least 80 percent of users. Designing for the 20 percent who are power users makes
  it unusable for most. Involve a broad range of users to find the 80 percent solution.

#### Managing Complexity

- Keep the design as simple as possible; simple design is good design.

#### Using Progressive Disclosure

- Show the most common choices first and hide complex choices or extra information at first, so novices can learn
  and experts keep the power.
- In dialog boxes, show only the most common options at first. The standard method: a More Choices button in the
  lower-left corner; clicking it expands the dialog and renames the button Fewer Choices (Figure 3-1).
- Extend the bottom of the window for the extra information. Moving one side is acceptable. Don't expand
  symmetrically in all directions: it destroys the sense of one object with part hidden (Figure 3-2).
- Keep all controls visible at all times.
- If the larger dialog won't fit on screen, move it the minimum needed. On Fewer Choices, keep it in its new
  position; don't move it back.

#### Implementing Preferences

- Preferences are user-defined settings remembered from session to session, affecting the application's behaviour or
  the attributes of content.
- Implement as preferences only what users find useful; don't make one large dialog of every preference you can
  think of. Eliminate settings for special cases and build flexible behaviour into the application instead.
- A preference is changed infrequently. Choices changed many times in a session go in a menu or other element with
  easy, modeless access.

#### Extending the Interface

- When no standard element meets a need, combine standard elements or create new ones.

#### When to Go Beyond the Guidelines

- People rely on the standard interface. Don't copy other platforms' elements or behaviours; they confuse users who
  don't know them.
- Going beyond is justified when you create a feature for which no element or behaviour exists (extend in a
  prescribed way), or when an existing element almost fits and a small modification improves it.

#### Build on the Existing Interface

- Start from the defined visual and behavioural language: what an element's appearance means (the look) and how
  people expect it to behave (the feel).
- Visual cues trigger recognition: the drop shadow and arrow on a pop-up menu; the rounded rectangle and action label
  of a push button. People expect a clicked button to highlight, and may expect it to dismiss a dialog or change the
  document.
- Don't mix visual cues: a drop shadow on a push button makes it look like a pop-up menu.

#### Don't Assign New Behaviors to Existing Objects

- Use standard elements in the standard way; don't change their behaviour. A new behaviour needs a new element.
  Elements that behave differently in different situations make the interface unpredictable.
- Example: don't mark a subpalette with an ellipsis; in menus the ellipsis means the command needs more information
  before it runs, not that more appears (Figure 3-3). Use a right-pointing triangle, by analogy with submenus
  (Figure 3-4).

#### Create a New Interface Element Cautiously

- Be cautious: a new element can add needless complexity. First make sure existing elements can't do the job.
  Involve users in designing the new element to learn whether it is intuitive.

#### Involving Users in the Design Process

- Expose designs to users in every phase; they find flaws early, when changes are cheap.

#### Define Your Audience

- Step one, at the start: define the users and analyse the audience: what they are like, how they would use the
  product, similar products they have, features they want.

#### Analyze Tasks

- Step two: a task analysis for each anticipated task. Look at how people do it without a computer, then how the
  computer can help. Imagine a scenario, list each task, break each into steps, order them as people do them, and
  read the list to someone to see whether they can do the task from it.

#### Build Prototypes

- Step three: build a prototype from what you know of users, skills and tasks, to verify workability. Storyboards of
  the steps, or a simulation in prototyping software.

#### Observe Users

- Step four: user observation. Watch and listen to users working with the prototype.
- Decide before testing what you are testing and what not; limit the scope.
- Pick participants with the demographics and experience of the typical target user.
- Base tasks on the task analyses; write them as short, simple instructions that are clear and complete but don't
  explain how to do what you are testing.
- Record what you learn, revise the prototype, observe again; iterate until the audience's needs are met.

#### Ten Steps for Conducting a User Observation

The test is not an experiment and gives no statistical data; it shows where people have difficulty.

1. Introduce yourself and describe the purpose in very general terms; usually don't say what you are observing.
   Stress that you are testing the product, not the participant ("If you have trouble with some of the tasks, it's
   the product's fault, not yours").
2. Tell the participant it's OK to quit at any time. Never leave this step out.
3. Explain each piece of equipment in the room and how it will be used.
4. Ask participants to think aloud; explain why and demonstrate.
5. Explain that you will not provide help. Decide beforehand when you will step in (for example after at least three
   minutes of struggle, or for a set of problems); intervene rather than let a very frustrated participant give up.
   Give participants no more information than real users will have; ask them to voice questions anyway.
6. Describe in general terms what the participant will do; explain the materials and their order; give written task
   instructions. Don't demonstrate what you are testing; show before and after screens and ask what they observe
   rather than asking an opinion of a final design.
7. Ask for questions, then begin.
8. During the observation: stay alert; prompt by a set tester protocol, not often, but ask what the participant is
   thinking when they hesitate; be patient.
9. Conclude: explain what you were trying to find out, answer remaining questions, discuss interesting behaviours,
   ask for suggestions.
10. Use the results: attribute difficulties to the product design, not the participant. Schedule time between
    sessions for notes; mark tape positions to review; review all data; look for where participants had trouble and
    for patterns. Keep an objective, factual record (a hand-held video camera or a tape recorder is enough); write a
    report; fix the problems and test again.

## What still holds

- Each feature costs size, speed, complexity, documentation and errors; resist feature cascade.
- Design for the 80 percent, not the power-user 20 percent.
- Progressive disclosure: common options first, a labelled control that reveals more and renames itself, growth
  downward, all controls visible, and no jump back on collapse.
- Few preferences, only for rarely changed settings; frequently changed choices stay modeless in the work.
- Build on existing elements; don't change a standard element's behaviour; a new behaviour gets a new element.
- Don't mix cues between elements; don't borrow another platform's idioms.
- Mark "more inside" with the same sign the system already uses for it; don't reuse a sign with another meaning.
- Involve users: audience, tasks, prototypes, observation, iteration; the ten-step protocol is still sound.
- Not taken: the rounded-rectangle push button and drop-shadowed pop-up (Dawid's cut corners and the current
  materials win); the submenu triangle as a disclosure sign is replaced by this system's own conventions.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| 1992-development-process-01 | Weigh each feature's costs (size, speed, complexity, refinement time, documentation, errors, effect on others) against its benefit. | adopt | | principles |
| 1992-development-process-02 | Keep users' interests foremost over market pressure for feature counts. | adopt | | principles |
| 1992-development-process-03 | Avoid feature cascade; stick to the product's original intent. | adopt | | principles |
| 1992-development-process-04 | Design for at least 80 percent of users, not the 20 percent of power users. | adopt | | principles |
| 1992-development-process-05 | Keep the design as simple as possible. | adopt | | principles |
| 1992-development-process-06 | Progressive disclosure: show the most common choices first, hide complex ones. | adopt | | principles, form |
| 1992-development-process-07 | A More Choices button in the lower-left of a dialog expands it and becomes Fewer Choices. | adapt | A text button such as "More options" at the start of the button row toggles to "Fewer options"; the section opens by clicking its labelled header, with no chevron. | form, popover-dialog, button |
| 1992-development-process-08 | Expand a dialog downward (or one side); never symmetrically in all directions. | adopt | Extra content appears below; the dialog's top edge stays put. | popover-dialog, motion |
| 1992-development-process-09 | Keep all controls visible at all times. | adopt | The button row stays in view when the dialog grows. | popover-dialog |
| 1992-development-process-10 | If the expanded dialog won't fit, move it the minimum needed; don't move it back on collapse. | adapt | The dialog body scrolls inside the viewport instead of moving; nothing jumps back on collapse. | popover-dialog |
| 1992-development-process-11 | Preferences only for what users find useful; no large dialog of every possible preference. | adopt | Minimise settings (settings-04 in reference/apple-foundations/settings.md). | form |
| 1992-development-process-12 | Replace special-case settings with flexible built-in behaviour. | adopt | | principles |
| 1992-development-process-13 | A preference is changed infrequently; choices changed often in a session go in a menu or modeless control. | adopt | In-view controls (filters, toggles) for frequent choices; settings for rare ones (settings-09). | form, tool-page |
| 1992-development-process-14 | Extend the interface by combining standard elements before making new ones. | adopt | | principles |
| 1992-development-process-15 | Don't copy other platforms' elements or behaviours. | adapt | Follow web and desktop conventions people know; don't borrow mobile idioms (swipe, bottom tab bar) for desktop. | principles |
| 1992-development-process-16 | Go beyond the guidelines only for a feature with no existing element, or a small improvement to one that almost fits. | adopt | | principles |
| 1992-development-process-17 | Build on the look and feel of existing elements; visual cues tell people what an element is. | adopt | | principles, interaction |
| 1992-development-process-18 | Push buttons are rounded rectangles with an action label; pop-ups carry a drop shadow and arrow. | leave | Dawid's rule: cut corners; button shapes and depth follow the system's shape and elevation pages | - |
| 1992-development-process-19 | A clicked button highlights; it may dismiss a dialog or change the document. | adopt | Pressed state on press. | button, interaction |
| 1992-development-process-20 | Don't mix visual cues between elements (a shadowed button looks like a pop-up). | adopt | Each component keeps a distinct look; buttons and selects never share a cue. | button, select |
| 1992-development-process-21 | Use standard elements in the standard way; a new behaviour gets a new element. | adopt | | principles |
| 1992-development-process-22 | Don't reuse a sign with another meaning (no ellipsis for a subpalette; ellipsis means more input is needed). | adopt | Ellipsis on a command only when it opens a dialog that needs more input. | menu, writing |
| 1992-development-process-23 | Mark a subpalette with a right-pointing triangle, by analogy with submenus. | adapt | The system's submenu icon marks a submenu or subpalette the same way; it is never used for expand and collapse. | menu, icons |
| 1992-development-process-24 | Create a new element cautiously, only when existing ones can't do the job, and test it with users. | adopt | | principles |
| 1992-development-process-25 | Expose designs to users in every phase. | adopt | | principles |
| 1992-development-process-26 | Define the audience at the start. | adopt | | principles |
| 1992-development-process-27 | Do a task analysis for each task: scenario, tasks, ordered steps, read back to someone. | adopt | | principles |
| 1992-development-process-28 | Prototype with storyboards or simulations. | adopt | | principles |
| 1992-development-process-29 | Observe users with the prototype; limit the test's scope; pick typical participants; write short task instructions that don't explain what is tested. | adopt | | principles |
| 1992-development-process-30 | Iterate: revise and observe again until the audience's needs are met. | adopt | | principles |
| 1992-development-process-31 | Follow the ten-step observation protocol (purpose, right to quit, equipment, think aloud, no help, materials, questions, alertness, conclusion, results). | adopt | | principles |
| 1992-development-process-32 | Attribute participants' difficulties to the design, not the participant; keep a factual record and test again after fixes. | adopt | | principles |
