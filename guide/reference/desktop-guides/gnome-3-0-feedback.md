---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: GNOME Human Interface Guidelines 3.0: Feedback
document: gnome-3-0
chapters:
  - Feedback
source: https://aresluna.org/ui-style-guides/GNOME/GNOME%20Human%20Interface%20Guidelines%20(3.0)/3.0/index.html
pages: 7
read: in full
---

# Feedback (GNOME HIG 3.0)

## What it covers
Chapter 7 is about making an application feel responsive: what responsive applications do, the response times users accept, how to respond to requests, the kinds of visual feedback, how to choose among them, and how to let users stop a command. Sections run in this order: Characteristics of Responsive Applications, Acceptable Response Times, Responding to User Requests, Types of Visual Feedback, Choosing Appropriate Feedback, Allowing Interruptions.

## Principles
- Highly responsive applications put users in control: they acknowledge each request quickly, give continuous feedback on progress, and let users finish tasks without unacceptable delay.
- Responsiveness can sometimes improve without faster code (see Responding to User Requests).
- The longer the user senses a logical stopping point, the more willingly they wait.

## Rules and values
### Characteristics of Responsive Applications
- Responsive applications: give immediate feedback even when they cannot fulfil the request at once; handle queued requests as users expect (discard irrelevant ones, reorder by probable priority); let users do other work while long operations run, especially operations users did not ask for (reclaiming memory, housekeeping); give enough feedback for users to understand what they are doing; show that processing is in progress; show or estimate how long lengthy operations take; let users set the pace when possible and stop started tasks.
- Unresponsive applications: give late or no feedback; block other work or cancelling during extended operations; show no estimate of duration; ignore requests during unrequested housekeeping.

### Acceptable Response Times
- Make each delay as short as possible, unless users need time to see information before it is erased.
- Table 7-1 Maximum acceptable response times:

| UI event | Maximum acceptable response time |
|---|---|
| Mouse click, pointer movement, window movement or resizing, keypress, button press, drawing gesture, other UI input event involving hand-eye co-ordination | 0.1 second |
| Displaying progress indicators, completing ordinary user commands (for example closing a window), completing background tasks (for example reformatting a table) | 1.0 second |
| Displaying a graph or anything else a typical user would expect to take time (for example a new list of all a company's financial transactions for an accounting period) | 10.0 seconds |
| Accepting and processing all user input to any task | 10.0 seconds |

- Verify feedback within 100 ms (0.1 s) after each key press, mouse movement or other physical input.
- Verify feedback within 100 ms after each change in the state of controls that react to input (displaying menus, indicating drop targets).
- Verify no more than 1 second to display each progress indicator, complete each ordinary command or complete each background task.
- Verify no more than 10 seconds to accept and process all user input to any task, including each step of a multistep task such as a wizard.
- If an application cannot meet these limits it probably has a general problem in one algorithm or module.

### Responding to User Requests
- Display feedback as soon as possible.
- If not all requested information can be shown, show the most important first.
- Display approximate results while calculating finished results.
- If users repeat a slow command rapidly, fake its effects rather than processing each (show each new table row at once; create the database rows when the user finishes adding).
- Work ahead: use idle time to prepare the most likely next command (prepare the next email message).
- Use background processing for less important tasks and housekeeping.
- Delay work that is not urgent.
- Discard unnecessary operations (several rapid Back clicks: show only the final page).
- Use dynamic time management: change priorities at run time by state (delay printing while the user edits).
- Display an estimate of how long each lengthy operation will take.
- If a command may take longer than 5 seconds on an object, let users interact with the parts of the object and application not directly affected.
- If a command gives lengthy output, show partial results as they arrive; scroll the results until the user moves input focus to a component involved in the scrolling (a scrollbar or text area).

### Types of Visual Feedback
- Two kinds: pointer feedback and progress animations.

### 7.4.1. Pointer Feedback
- Pointer feedback changes the pointer shape. A busy pointer means an operation is in progress and the user cannot do other tasks; a busy-interactive pointer means it is in progress but the window is still interactive. Figure 7-1: busy pointer (left), busy-interactive pointer (right).

### 7.4.2. Progress Animations
- Progress animations show how much of an operation is complete, or only that it is ongoing; they are a progress bar or a progress checklist.
- Open a progress animation as soon as possible after you know it is needed; close it automatically as soon as the operation completes.
- Use a measured progress bar if the application can estimate the duration or the proportion complete.
- If it can estimate neither: a one-step operation uses an indeterminate bar; two or more steps use a progress checklist that shows a check mark for each completed step.

### 7.4.2.1. Progress Bars
- Types of progress bars and when to use them: see Controls, Progress Bars.

### 7.4.2.1.1. Progress Windows vs. the Statusbar
- Rule of thumb: use the statusbar when the operation is expected to take fewer than ten seconds, otherwise a progress window.
- Opening a new window, especially for a short operation, can needlessly disrupt workflow.
- Progress windows can convey more information.
- Many progress windows can be open at once; a statusbar shows only one operation.
- Progress windows provide a Cancel button.

### 7.4.2.2. Checklist Windows
- A checklist window shows the sequence of stages in an operation. Figure 7-2: a checklist window.

### Choosing Appropriate Feedback
- Consider: whether the application can estimate progress; whether the operation blocks further commands; whether the application has a dedicated space such as a statusbar.
- "Internal progress animation" means one in the application's status area; "external" means anywhere else, typically an alert box.
- Table 7-2 Visual feedback for operations taking at least 1 second:

| Typical duration > 5 s? | User blocked from further commands? | Dedicated status area? | Appropriate feedback |
|---|---|---|---|
| Yes | Yes | Yes | Internal animation plus pointer feedback |
| Yes | Yes | No | Pointer feedback |
| Yes | No | Yes | Internal animation |
| No | Yes | Yes | Internal animation plus pointer feedback |
| No | Yes | No | External animation plus pointer feedback |
| No | No | Yes | Internal animation |
| No | No | No | External animation |

- Use a busy pointer whenever users are blocked for 1 second or longer; show it less than 1 second after the operation starts.
- If a command will likely take 10 seconds or longer, provide a Stop or Cancel button, also activated by Esc, that ends processing even if the effects cannot be undone.
- With an external animation, leave its window on screen at least 1 second after completion with a success message; change Stop or Cancel to OK during this time; pressing OK closes the window immediately.

### Allowing Interruptions
- Let users stop commands in progress, even when stopping cannot undo all effects.
- Put a Stop or Cancel button (also Esc) near the progress animation.
- Label it Cancel if the whole operation can be abandoned cleanly, leaving the prior state; end the command immediately on press.
- Label it Stop if the command can be interrupted but its effects so far cannot or should not be reversed; on press open an alert warning of side effects with only two buttons, one to continue and one to end at once.
- Alternatively put the button near the control that issued the command, only if there is no progress animation, or the animation sits in a status area or other place without room for the button.
- In the Stop alert make the message and button labels specific. Use "Continue deleting files?" with [Continue Deleting] and [Stop Deleting], not "Operation interrupted, continue?" with [Yes] [No] (unclear whether Yes continues the operation or the interruption).

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| g30-07-01 | Acknowledge every request immediately, even when it cannot be fulfilled at once | adopt | | interaction, progress |
| g30-07-02 | Handle queued requests sensibly: drop stale ones, reorder by probable priority | adopt | | interaction |
| g30-07-03 | Let users do other work while long or housekeeping operations run | adopt | | progress, interaction |
| g30-07-04 | Show that processing is in progress and estimate how long lengthy operations take | adopt | | progress |
| g30-07-05 | Let users stop started tasks and set the pace where possible | adopt | | progress, button |
| g30-07-06 | Respond to physical input and control state changes within 0.1 second | adopt | Interaction and motion tokens stay at or under 100 ms for state feedback | interaction, motion |
| g30-07-07 | Show progress indicators, finish ordinary commands and background tasks within 1.0 second | adopt | | progress, interaction |
| g30-07-08 | Accept and process all input to a task, including each wizard step, within 10.0 seconds; chart or long-list displays within 10.0 seconds | adopt | | progress, chart |
| g30-07-09 | Show feedback early, the most important information first, and approximate results while calculating | adopt | Skeleton or partial content first | progress, data-table |
| g30-07-10 | Fake the effects of rapid repeated commands, then commit when the user finishes | adapt | Optimistic update with a visible pending state, rolled back with a message on failure | interaction, inline-message |
| g30-07-11 | Work ahead, process in the background, delay non-urgent work, discard unneeded operations, manage time dynamically | adapt | Long work runs in the background while the page stays responsive, with its progress shown (progress page); work nobody needs is dropped. | progress, interaction |
| g30-07-12 | If a command may take over 5 seconds, keep unaffected parts of the object and application usable | adopt | | progress, interaction |
| g30-07-13 | Show partial results of lengthy output as they arrive, scrolling until the user takes scroll focus | adopt | | data-table, progress |
| g30-07-14 | Busy and busy-interactive pointer shapes | adapt | CSS cursor `progress` (interactive) and `wait` (blocked); show within 1 second | interaction, progress |
| g30-07-15 | Open a progress animation as soon as it is needed and close it automatically on completion | adopt | | progress |
| g30-07-16 | Measured bar if duration or proportion is known; indeterminate bar for a one-step unknown; checklist with check marks for a multi-step unknown | adopt | Check marks are an icon plus the step word, not colour alone | progress, status-label |
| g30-07-17 | Use the statusbar for operations under ten seconds, a progress window otherwise | adapt | A status-area bar under ten seconds, a progress panel or dialog above | progress, app-shell, popover-dialog |
| g30-07-18 | Weigh window disruption, information, concurrency and Cancel when choosing statusbar versus window | adopt | | progress, popover-dialog |
| g30-07-19 | Checklist window shows the stages of an operation | adopt | | progress, popover-dialog |
| g30-07-20 | Pick feedback from the duration, blocking and status-area table (Table 7-2) | adopt | Reproduce the table in the progress page's guidance | progress |
| g30-07-21 | Show a busy pointer whenever users are blocked for 1 second or more, within 1 second of starting | adapt | A wait cursor plus a visible busy state on the blocked region | progress, interaction |
| g30-07-22 | Provide Stop or Cancel, also on Esc, for commands of 10 seconds or more | adopt | | progress, button, interaction |
| g30-07-23 | Keep an external animation window up at least 1 second after completion with a success message; the button becomes OK and closes it at once | adapt | Completion message stays at least 1 second; the button reads Done | progress, messages |
| g30-07-24 | Put Stop or Cancel near the progress animation, or near the issuing control when no animation or no room | adopt | | progress, button |
| g30-07-25 | Cancel abandons cleanly and ends the command at once | adopt | | button, popover-dialog |
| g30-07-26 | Stop keeps effects so far, and asks a two-button alert to continue or end | adopt | | popover-dialog, messages |
| g30-07-27 | Alert labels are specific ("Continue Deleting", "Stop Deleting"), never Yes and No | adapt | Specific verb labels in sentence case ("Continue deleting", "Stop deleting") | popover-dialog, writing |
