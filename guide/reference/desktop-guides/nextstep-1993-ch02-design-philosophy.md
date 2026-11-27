---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: "NeXTSTEP User Interface Guidelines (Release 3, 1993): Chapter 2: Design Philosophy"
document: nextstep-1993
chapters:
  - "Chapter 2: Design Philosophy"
source: https://aresluna.org/ui-style-guides/NeXT/NeXTSTEP%20User%20Interface%20Guidelines%20(1993).pdf
pages: PDF pages 28-35 (printed pages 13-20)
read: in full
---

# Chapter 2: Design Philosophy (NeXTSTEP 1993)

## What it covers
The principles behind the interface. It opens with the need to serve novices and experts, then gives Basic Principles
(consistency, user control, naturalness, using the mouse), the three Action Paradigms (direct manipulation, targeted
action, modal tool), a section on Extensions, and a short section on Testing User Interfaces.

## Principles
- An interface must serve both novice and experienced users and combine simplicity with efficiency.
- For the novice or infrequent user it must be simple and easy to learn and remember, with no relearning after a long absence.
- For the experienced user it must be fast and efficient; nothing should get in the way or divert attention from the task.
- Graphical objects borrow features of real objects, so the computer is an extension of the familiar world; the same
  attributes that give simplicity to novices give efficiency to experts.
- Four basic principles: consistency across all applications; the user is in charge of the workspace and its windows; the
  interface feels natural; the mouse, not the keyboard, is the primary instrument for input.
- Real users must try the interface; nothing replaces that.

## Rules and values
### (Chapter introduction)
- Novice and expert needs are met in ways that do not conflict (listed under Principles).
- Graphical buttons work like real buttons; windows behave like separate tablets or sheets of paper; sliders act like
  physical counterparts.
- Picking an option should be as easy as flicking a switch. Resizing a window should be as direct as pulling on a tab.

### Basic Principles
- Four principles (listed under Principles) are especially important.

### Consistency
- When all applications share the same basic interface, every application benefits: each is easier to learn, so more
  likely to be accepted and used.
- Common operations are shared by every application: selecting, editing, scrolling, setting options, choosing from a
  menu, managing windows. Reliable conventions are possible only when these are the same everywhere.
- Users should carry knowledge of one application to the next instead of meeting special rules in each.

### User Control
- The workspace, and the keyboard and mouse, belong to the user, not any one application.
- Users must always be free to choose which application and window to work in, and to rearrange windows as they like.
- The user should have the widest possible freedom of action. An application must not arbitrarily restrict what the user
  can do. If an action makes sense it should be allowed.

### Modes
- Applications should avoid arbitrary modes (periods when only certain actions are allowed). Modes ease programming but
  take the decision from the user.
- Modes are sometimes reasonable, since the same action can have different results in different contexts.
- When permitted, a mode should be freely chosen, provide an easy way out, be visually apparent, and keep the user in
  control.
- NeXTSTEP uses modes in three situations only: the modal tool paradigm; attention panels; spring-loaded modes that last
  only while a key or mouse button is held down.

### Acting for the User
- It is sometimes right for an application to act for the user without waiting, for example preselecting an item in a
  panel when the user always selects one after opening it.
- The aim is to simplify the task and make a user action possibly unnecessary.
- The end result must be the same as if the user had done it. If the display changes when the user selects an item, it
  must also change when the application selects one.
- Actions on the user's behalf should be simple and convenient, or they annoy and weaken the user's sense of control.
- If there is any doubt whether to act for the user, do not. Doing too little is better than too much.

### Naturalness
- A graphical interface can feel natural: the screen is a visual metaphor for the real world, and its objects are
  manipulated the way familiar real objects are.
- "Intuitive" means the interface behaves as expected from experience with real objects.
- Graphical objects need not resemble physical ones in every detail, but they must behave as experience leads users to
  expect. Example: objects stay where they were put and do not disappear and reappear unless someone causes it.
- A dial or switch must be immediately recognisable and used for the sorts of operations real dials and switches are used for.
- Each application should maximise intuitiveness: choose graphical objects suited to the task so users feel at home.

### Using the Mouse
- All aspects of the interface are graphical objects on screen and are operated mainly by the mouse. The keyboard is
  principally for entering text.
- Keyboard alternatives to mouse actions are often a good idea, as efficient shortcuts for experienced users. They are
  always optional. Visual representations on screen never are.
- A keyboard operation without a corresponding mouse-oriented on-screen operation is not appropriate.
- Mouse operations should follow established paradigms users can rely on, to give the mouse the naturalness and
  consistency the keyboard gives experienced typists.

### Action Paradigms
- Well-defined paradigms are needed: broad enough for the widest variety of applications, precise and limited enough that
  users always know what actions are possible and appropriate.
- Three paradigms: direct manipulation, targeted action, modal tool.

### Direct Manipulation
- Most objects respond directly to the mouse: a button highlights when pressed, a window comes forward when clicked, a
  slider knob moves when dragged.
- It is the most intuitive paradigm and the best for changing the position and size of graphical objects. Windows are
  reordered, resized and moved only through direct manipulation.
- Dragging icons that stand for documents, applications, mail messages and other stored objects manipulates the objects
  (for example dragging an icon changes the file's place in the file hierarchy).
- Objects using the other two paradigms must also respond to direct manipulation: buttons and menu commands cannot be
  resized or moved but they highlight when pressed, which shows the action has invoked another paradigm.

### Targeted Action
- Controls (buttons, scrollers and the like) are the means by which the user instructs the application. Clicking a close
  button highlights it and removes the window.
- All controls act on a target: the entire application (Quit), a window (the close button, Close Window), or a subset of
  a window's contents the user selected (Cut).
- The target can be editable text or graphics, or another object such as a window or a file icon (the Workspace Manager
  Destroy command).
- When the user must choose a target explicitly, the target is always selected before the control is chosen (select
  text, then choose Cut from the Edit menu).
- Targeted action with explicit selection is the normal paradigm. Advantages: a sequence of different actions can apply to
  the same target (change font, then size, then copy); one control can act on many kinds of target (Cut deletes text,
  graphics, icons).
- Where direct manipulation is the most natural way to do an operation, prefer it. Because it is not enough for many
  operations, targeted action is the most common paradigm (resizing a window by dragging is natural; setting text size by
  dragging letters is not).

### Modal Tool
- The user changes the meaning of later mouse actions by choosing a tool, often from a palette of tools. Each tool enables
  its own set of operations (for example separate tools for ovals, rectangles and lines).
- The cursor takes a different shape for each tool and the tool stays highlighted, so the chosen tool is apparent.
- A mode usually limits freedom and is undesirable. In this paradigm it is acceptable because: the mode is not hidden
  (cursor shape and highlighted tool); it is not unexpected (a direct user choice, not a by-product); the way out (usually
  clicking another tool) is apparent, easy and always available; it mimics the real world (choose a tool, finish, choose
  the next).
- Use it when one type of operation will repeat for some time (drawing lines). Do not use it if the user would have to
  choose a new tool before every action.
- Figure: a Tools palette with several tools and the cursor that shows a mode is in effect.

### Extensions
- Users count on a basic set of familiar operations. Each application must make its paradigms apparent: controls look like
  controls (targeted action), palettes of tools are self-evident.
- An application must make sure its paradigm fits the action. Example: do not force users to choose a "moving tool" or a
  control to move an object; objects should move by direct manipulation.
- New unanticipated operations may need an extension to the interface, but an extension is a last resort: exhaust all
  solutions within the standard interface first, weigh the added function against the loss of consistency between
  applications, make the extension clearly different from existing paradigms, let it grow naturally out of the standard
  interface, and keep it within the general principles above.

### Testing User Interfaces
- Success depends on real users. There is no substitute for letting users try the interface, even before any function
  stands behind it, to see whether it makes sense to them and lets them do what they want.
- Books on user testing are listed in "Suggested Reading".

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| nx93-02-01 | Serve novices (simple, easy to learn and remember) and experts (fast, efficient, nothing in the way) at once. | adopt | | principles |
| nx93-02-02 | Combine simplicity with efficiency in ways that do not conflict. | adopt | | principles |
| nx93-02-03 | Borrow features of real objects so the interface extends the familiar world. | adopt | | principles |
| nx93-02-04 | Be consistent across all applications; use the same selecting, editing, scrolling, option, menu and window operations everywhere. | adopt | | principles, interaction |
| nx93-02-05 | Let users carry knowledge from one application to the next instead of learning special rules. | adopt | | principles |
| nx93-02-06 | The user is in charge of the workspace: free to choose application and window and to rearrange windows. | adapt | Panels, the nav bar and split views can be shown, hidden and resized by the user; the app remembers the layout. | app-shell, layout |
| nx93-02-07 | Give the user the widest possible freedom of action; do not restrict arbitrarily; allow an action if it makes sense. | adopt | | interaction |
| nx93-02-08 | Avoid arbitrary modes. | adopt | | principles, interaction |
| nx93-02-09 | A permitted mode is freely chosen, has an easy way out, is visually apparent and keeps the user in control. | adopt | | interaction |
| nx93-02-10 | Use modes only for modal tools, attention panels and spring-loaded states held by a key or button. | adapt | Modes are modal tools, modal dialogs and press-and-hold states only. | interaction, popover-dialog |
| nx93-02-11 | Act for the user when it makes an action unnecessary (preselect the item the user will always pick). | adopt | | interaction, form |
| nx93-02-12 | An action taken for the user must have exactly the same result as if the user did it, including display changes. | adopt | | interaction |
| nx93-02-13 | Keep actions on the user's behalf simple and convenient. | adopt | | interaction |
| nx93-02-14 | If in doubt, do not act for the user; do too little rather than too much. | adopt | | principles |
| nx93-02-15 | Make the interface natural: it behaves as users expect from real objects. | adopt | | principles |
| nx93-02-16 | Objects stay where they were put and do not vanish or reappear unless caused. | adopt | | interaction, motion |
| nx93-02-17 | A dial or switch is immediately recognisable and used for what real dials and switches do. | adopt | | switch |
| nx93-02-18 | Choose graphical objects that suit the task so the application is as intuitive as possible. | adopt | | principles |
| nx93-02-19 | Operate graphical objects mainly with the pointing device; the keyboard is for text. | adapt | Pointer first, but every control must also work from the keyboard, with a visible focus ring (Apple wins: reference/apple-desktop/2009-user-input.md). | interaction, accessibility |
| nx93-02-20 | Keyboard alternatives are optional shortcuts; an on-screen representation never is. | adopt | | interaction, accessibility |
| nx93-02-21 | A keyboard operation with no on-screen mouse-oriented operation is not appropriate. | adopt | | interaction |
| nx93-02-22 | Define a small set of mouse paradigms: direct manipulation, targeted action, modal tool. | adopt | | interaction |
| nx93-02-23 | Direct manipulation: objects react while manipulated (button highlights when pressed, knob moves when dragged). | adopt | | interaction, button |
| nx93-02-24 | Position and size of objects are changed through direct manipulation (windows are moved and resized only by dragging). | adapt | Resizable panels and splitters are dragged; they also accept arrow keys. | panel, layout |
| nx93-02-25 | Dragging an icon manipulates the object it stands for. | adopt | | interaction |
| nx93-02-26 | Buttons and menu commands show pressed feedback (highlight) even though they cannot move. | adopt | A pressed state token on every control. | button, menu |
| nx93-02-27 | Controls act on a target: the application, a window or the selected content. | adopt | | interaction |
| nx93-02-28 | When a target must be chosen explicitly, select the target first, then choose the control. | adopt | | interaction, data-table |
| nx93-02-29 | A series of actions can apply to one selected target, and one control can act on different kinds of target. | adopt | | interaction |
| nx93-02-30 | Prefer direct manipulation where it is the natural way; otherwise use targeted action. | adopt | | interaction |
| nx93-02-31 | Modal tool: choosing a tool changes the meaning of later mouse actions; each tool has its own set of operations. | adopt | | interaction |
| nx93-02-32 | Change the cursor shape per tool and keep the tool highlighted. | adopt | Pointer shape and a selected state on the tool. | interaction |
| nx93-02-33 | A tool mode must not be hidden, unexpected or hard to leave; the way out is always available and apparent. | adopt | | interaction |
| nx93-02-34 | Use modal tools only for operations repeated for some time, not when a new tool is needed before every action. | adopt | | interaction |
| nx93-02-35 | Controls look like controls and tool palettes are self-evident. | adopt | | principles, button |
| nx93-02-36 | The paradigm must fit the action: never require a move tool or control just to move an object. | adopt | | interaction |
| nx93-02-37 | Extend the interface only as a last resort, after exhausting the standard one, and make the extension clearly different and grown from it. | adopt | New components are added only when no existing component fits. | principles, overview |
| nx93-02-38 | Test the interface with real users, even before there is function behind it. | adopt | | principles |
