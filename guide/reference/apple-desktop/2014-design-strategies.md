---
session_id:
  - 0324ba22-5562-49e1-9882-8a51a75e26ba
title: "OS X Human Interface Guidelines (2014): Design Strategies"
document: "OS X Human Interface Guidelines (2014)"
source: https://aresluna.org/ui-style-guides/Apple%20Mac/OS%20X%20Human%20Interface%20Guidelines%20%282014%29.pdf
pdf_pages: "60-69"
printed_pages: "60-69"
chapters: [Design Principles, User-Centered Design]
read: in full
guide_pages: [principles, icons, motion, interaction, menu, accessibility, layout, writing, messages, popover-dialog]
---

# OS X Human Interface Guidelines (2014): Design Strategies

## Chapter structure

Part II opens with a one-page list (PDF 60) and has two chapters. "Design Principles" (PDF 61-66) has nine sections,
each a principle explained in prose with an example from OS X; one figure (a racing-game dashboard) illustrates
aesthetic integrity. "User-Centered Design" (PDF 67-69) has five sections describing a design process, ending with
two bold rules (feature cascade, the 80-20 rule). There are no tables.

## Rules

### Design Principles

The principles form the foundation of elegant, efficient, intuitive and delightful apps.

#### Mental Model

- A mental model is the concept people carry of an object or experience; they refine it as they learn.
- Acknowledge the mental models people bring, because they set expectations (email tasks: composing, reading,
  sending, managing; objects: messages, mailboxes, addresses; rooted in physical letters).
- Don't treat mental models as blueprints: build on them and extend them, balancing the familiar with the new.

#### Metaphors

- Use metaphors of concrete, familiar ideas to convey objects and actions (file folders for documents).
- Metaphors extend to motion: work with expectations of how objects move; don't defy gravity without good reason.
- A metaphor suggests appearance and behaviour but is not an implementation specification; let the computer extend
  it (the Trash holds more than a wastebasket).

#### Explicit and Implied Actions

- An action has three steps: identify an object onscreen, select or designate it, perform an action by a command or
  by direct manipulation.
- An explicit action states its result: menus list the commands valid for the selection; the name says what it
  does; the state (dimmed or enabled) says whether it is valid now; users needn't memorise commands.
- An implied action conveys its result through visual cues or context (drag and drop: pointer and destination
  appearance predict the result). Users must recognise the objects, the manipulation and the consequence.
- Apps usually support both for the same task; the mental model and the audience decide which suits.

#### Direct Manipulation

- An object stays visible while the user acts on it, and the effect is immediately visible (dragging a file icon,
  dragging text into another document, pinching to resize).
- Direct manipulation can feel more natural than explicit commands (drag a book onto a patron's name to check it
  out).

#### User Control

- The user, not the computer, initiates and controls actions.
- The right amount lies between instructing every step and allowing only basic actions; it depends on the
  audience's sophistication (novices like being shielded; experts want control).
- Use progressive disclosure: hide extra information or complex UI until the user needs or asks for it.

#### Feedback and Communication

- Keep a continuous conversation that tells users what is happening and gives them a sense of control.
- When users act, show that the input was received and is being handled; when a command can't run, say why and what
  to do instead.
- Subtle animation communicates responsiveness (the Dock icon bounces while an app opens) and clarifies
  relationships: a minimised window slips into the Dock; a sheet unfurls from the title bar; a popover emerges from
  the point of contact and floats above the window.
- Discoverability: active elements look clickable, the pointer shows where keyboard input goes, labels and menu
  items describe what users can do.

#### Consistency

- Consistency lets users transfer knowledge between apps; it does not mean looking the same as every app, but not
  forcing new ways to do things for no reason.
- Check consistency with: OS X standards (reserved and recommended shortcuts for their purposes, standard elements
  used correctly); the app itself (consistent terms, icons with one meaning, concepts presented alike, similar
  controls in similar places); earlier versions (terms and concepts unchanged); people's expectations (no extraneous
  features, matches the mental model).

#### Forgiveness

- Make most actions easily reversible so people explore without fear; this also makes the app feel reliable.
- Provide safety nets (Undo, Revert To) and defer committing edits (iPhoto changes the file only when the user
  wants).
- Tell users when a task will cause irreversible data loss; let them cancel, and still perform it once they confirm.

#### Aesthetic Integrity

- The visual and behavioural design is consistent with the content and tasks; it doesn't mean one style for all.
- A serious app keeps decoration subtle and uses standard controls and predictable behaviour; an intrusive,
  frivolous or arbitrary UI undermines trust. A game may be captivating, but its look still fits its purpose.

### User-Centered Design

- Stay focused on users throughout; once audience and task are defined, use them to shape every decision.

#### Know Your Audience

- Write scenarios of a typical day of a user; consider their environments, tools and constraints; visit workplaces.
- Test prototypes with people from the target audience; design for people, not computers.
- You know the app better than customers; use that to choose defaults and presentation, but you are not designing
  for yourself.

#### Analyze User Tasks

- Define and analyse the tasks; discover the mental model (components, organisation, workflow).
- Look at how people do the task without a computer: their terms, concepts, objects, gestures. Reflect them, but
  don't replicate every manual step; use the computer's strengths to streamline.

#### Build Prototypes

- Create an initial design and prototype it; prototypes need not be code (storyboards, prototyping software).

#### Do User Testing

- Let target users try the prototype; watch, listen, record. Designers and engineers may watch but must not
  interact with participants.
- Limit tests to key areas and the analysed tasks; instructions are clear and complete but don't explain what is
  being tested.
- Revise and test again; repeat until the needs are met.

#### Focus on Solutions, Not Features

- People use an app to reach a goal; integrate every feature tightly with the solution.
- Avoid feature cascade: if a proposed feature doesn't directly support the user's goal, leave it out.
- Follow the 80-20 rule: roughly 80% of users use a handful of features; about 20% use most or all. Emphasise the
  main-task features and identify those for power users.

## What still holds

- All nine principles carry over unchanged: mental model, metaphors, explicit and implied actions, direct
  manipulation, user control, feedback, consistency, forgiveness, aesthetic integrity.
- Menus show valid commands enabled and others dimmed.
- Progressive disclosure for complex or rare options.
- Undo and deferred commitment instead of confirmations; confirm only irreversible loss.
- Similar controls in similar places; one meaning per icon and term.
- Serious tools keep decoration subtle; standard controls, predictable behaviour.
- The process (audience, tasks, prototypes, testing) and the rules against feature cascade and for the 80-20 split.
- The Dock bounce and sheet unfurl are period examples, not rules for this system.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| 2014-design-strategies-01 | Acknowledge the mental models people bring; build on and extend them, not copy them. | adopt | | principles |
| 2014-design-strategies-02 | Use metaphors of concrete, familiar ideas for objects and actions. | adopt | | principles, icons |
| 2014-design-strategies-03 | Motion follows physical expectations; nothing defies natural laws without reason. | adopt | | motion |
| 2014-design-strategies-04 | A metaphor is not an implementation spec; let the computer exceed it. | adopt | | principles |
| 2014-design-strategies-05 | An action is identify, select, then act by command or direct manipulation. | adopt | | interaction |
| 2014-design-strategies-06 | Explicit actions: menus list commands valid for the selection; invalid ones are dimmed. | adopt | | menu, interaction |
| 2014-design-strategies-07 | Implied actions show their result through cues (pointer and destination appearance during a drag). | adopt | | interaction |
| 2014-design-strategies-08 | Support both explicit and implied actions for the same task. | adopt | Every drag has a menu command. | interaction, accessibility |
| 2014-design-strategies-09 | Direct manipulation: the object stays visible while acted on and the effect shows at once. | adopt | | interaction |
| 2014-design-strategies-10 | The user, not the computer, initiates and controls actions. | adopt | | principles |
| 2014-design-strategies-11 | Match the amount of control to the audience's sophistication. | adopt | | principles |
| 2014-design-strategies-12 | Use progressive disclosure for extra information and complex UI. | adopt | Open an item by clicking its header. | principles, layout |
| 2014-design-strategies-13 | Keep a continuous conversation: show input was received; when a command fails, say why and what to do. | adopt | | principles, writing, messages |
| 2014-design-strategies-14 | Use subtle animation to show responsiveness and the relationship between objects (a popover emerges from its anchor). | adapt | Popovers and dialogs open with the motion tokens from their anchor; no bounce. | motion, popover-dialog |
| 2014-design-strategies-15 | Discoverability: active elements look clickable; labels and menu items say what users can do. | adopt | | interaction, writing |
| 2014-design-strategies-16 | Consistency means not forcing new ways for no reason, not looking identical. | adopt | | principles |
| 2014-design-strategies-17 | Use reserved and recommended shortcuts for their purposes. | adopt | | accessibility, menu |
| 2014-design-strategies-18 | Within the app: consistent terms, icons with one meaning, similar controls in similar places. | adopt | | principles, writing, icons, layout |
| 2014-design-strategies-19 | Keep terms and concepts stable between releases. | adopt | | writing |
| 2014-design-strategies-20 | Meet people's expectations without extraneous features. | adopt | | principles |
| 2014-design-strategies-21 | Make most actions reversible so people explore without fear. | adopt | See reference/apple-foundations/undo-and-redo.md. | principles |
| 2014-design-strategies-22 | Provide safety nets (Undo, Revert) and defer committing edits. | adopt | | principles, interaction |
| 2014-design-strategies-23 | Warn of irreversible data loss; allow cancel; perform after confirmation. | adopt | | popover-dialog |
| 2014-design-strategies-24 | Aesthetic integrity: design consistent with the content and task; serious apps keep decoration subtle and behaviour predictable. | adopt | | principles |
| 2014-design-strategies-25 | Know your audience: scenarios, workplace visits, testing with target users; you are not the user. | adopt | | principles |
| 2014-design-strategies-26 | Analyse tasks and their mental model; reflect real terms and objects without replicating every manual step. | adopt | | principles, writing |
| 2014-design-strategies-27 | Build prototypes, not necessarily in code. | adopt | | principles |
| 2014-design-strategies-28 | User testing: observe, don't let designers interact, limit scope, don't explain what is tested, iterate. | adopt | | principles |
| 2014-design-strategies-29 | Integrate every feature with the solution; avoid feature cascade. | adopt | | principles |
| 2014-design-strategies-30 | Follow the 80-20 rule: emphasise main-task features; place power features for the 20%. | adopt | | principles |
