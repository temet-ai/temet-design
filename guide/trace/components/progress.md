---
session_id:
  - 1e090cc2-cff5-4dc8-a6d1-c298005750f3
---

# Trace: Progress

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| progress-01: Show nothing under 200 ms; show progress from 200 ms | reference/components/progress.md | yes | Owned by Motion; linked from Usage, first item ("as set on Motion") |
| progress-02: Bar with a value over 5 s when a total is known; running bar until then | reference/components/progress.md | yes | Usage: first two items; Behaviour table: The total becomes known (the 5 s line is Motion's) |
| progress-03: Determinate bar when the amount is known; running bar when not | reference/components/progress.md | yes | Usage, first two items; Variants: Bar and Running bar |
| progress-04: Report accurately at an even pace; never run to 90% and stall | reference/components/progress.md | yes | Best practices: "Report at an even, true pace" |
| progress-05: If work stalls, say what happened and what to do | reference/components/progress.md | yes | States: Stalled; Behaviour table: The work stalls |
| progress-06: The fill never moves backwards; if the total grows, say so and hold | reference/components/progress.md | yes | Best practices: "Keep the fill moving forward"; Behaviour table: A new value arrives |
| progress-07: A running bar becomes a determinate bar in the same place | reference/components/progress.md | yes | Behaviour table: The total becomes known |
| progress-08: One shape for a process; the system uses the bar only | reference/components/progress.md | yes | Variants: Bar, Running bar, Count, Meter; Sizes: Small line; no spinner is drawn |
| progress-09: A bar for one long task, a count for a few steps | reference/components/progress.md | yes | Usage: third item; Variants: Count; Best practices: "Use a count for a few separate steps" |
| progress-10: One progress for a group of items | reference/components/progress.md | yes | Best practices: "Show one progress for a batch"; Do and don't, third pair |
| progress-11: Say what is running in words, never "Loading" | reference/components/progress.md | yes | Best practices: "Say what is running"; Do and don't, first pair; Owned by writing, linked from that item |
| progress-12: Value as a count with its unit; percentage only without a unit | reference/components/progress.md | yes | Best practices: "Give the value as a count with its unit"; Specs: Value row (tabular figures) |
| progress-13: Time remaining in words, updated at most once a second | reference/components/progress.md | yes | Best practices: "Give the time left in words"; Behaviour table: A new value arrives (at most once a second) |
| progress-14: Label and value above the track, 8 px apart | reference/components/progress.md | yes | Anatomy: Label, Value; Specs: Label row to track (8 px) |
| progress-15: Progress in a consistent place for the same kind of work | reference/components/progress.md | yes | Behaviour, paragraph after the table: "The same kind of work shows its progress in the same place every time" |
| progress-16: Page-wide wait: one bar along the top edge of the content | reference/components/progress.md | yes | Behaviour, paragraph after the table: "A wait for a whole page is one bar at the top of the content" |
| progress-17: A loading card or panel shows the bar along its top edge | reference/components/progress.md | yes | Behaviour, paragraph: a loading card or panel shows a running bar along its top edge |
| progress-18: Work in a button is the button's loading state | reference/components/progress.md | yes | Owned by Button; linked from Usage, "Use something else for" |
| progress-19: In a constrained space use the small running line | reference/components/progress.md | yes | Usage: fourth item; Sizes: Small line, 2 px |
| progress-20: A progress in a toolbar or top bar keeps one fixed place and size | reference/components/progress.md | yes | Behaviour, paragraph: in a toolbar or the top bar progress keeps one place |
| progress-21: More items loading into a list show in the space where they will appear | reference/components/progress.md | yes | Behaviour, paragraph after the table: "more rows loading show below the last row" |
| progress-22: No progress indicator on every button in a list | reference/components/progress.md | yes | Behaviour, paragraph after the table: "One row's action shows its progress in that row only" |
| progress-23: The bar fills from the leading to the trailing side | reference/components/progress.md | yes | Specs: Width row ("the fill grows from the start edge") |
| progress-24: The bar spans its element's full width; none under 40 px wide | reference/components/progress.md | yes | Specs: Width row ("fills the width of its container"); the 40 px limit is not stated |
| progress-25: The progress is replaced by its result when the work ends | reference/components/progress.md | yes | Behaviour table: The work ends; States: Done |
| progress-26: Track 4 px in --rule, fill in --text | reference/components/progress.md | yes | Anatomy: Track, Fill; Specs: Track height, Track, Fill rows |
| progress-27: Square-ended track and fill, no rounded caps | reference/components/progress.md | no | Dawid's rule: no pills or fully rounded shapes |
| progress-28: Flat shape only; no wavy indicator or variable thickness | reference/components/progress.md | yes | Specs: Corner row (square, one 4 px height); Sizes show the flat bar and line only |
| progress-29: Fill at low values at least a 4 px square, not a dot | reference/components/progress.md | yes | Specs: Smallest fill (a 4 px square, never thinner) |
| progress-30: A stop mark marks the end of the track | reference/components/progress.md | yes | Anatomy: Stop mark; Specs: Stop mark row; Sizes: the small line has none |
| progress-31: The fill reaches 3:1 against its surface | reference/components/progress.md | yes | Specs: Fill row (--text, #141414 on a light surface); the ratio itself is not written |
| progress-32: No circular spinner or circular determinate indicator | reference/components/progress.md | no | Dawid's rule: no pills or fully rounded shapes |
| progress-33: Running bar: 35% segment, one pass every 1.2 s | reference/components/progress.md | yes | Variants: Running bar; Specs: Running segment row (--d-loop, 1200 ms) |
| progress-34: No shape-morphing loading indicator, container or pull-to-refresh | reference/components/progress.md | no | Dawid's rule: no pills or fully rounded shapes |
| progress-35: Offer a refresh as a button, never only a drag or pull | reference/components/progress.md | yes | Behaviour, paragraph after the table: content "updates in place, with no Refresh button"; no pull or drag is drawn |
| progress-36: Pull-to-refresh on phones and tablets | reference/components/progress.md | no | outside the desktop-only scope: touch gesture |
| progress-37: Update content automatically so people need not refresh | reference/components/progress.md | yes | Behaviour, paragraph after the table: "Content that changes while people watch updates in place" |
| progress-38: Do not label a small running line; a standalone bar keeps its label | reference/components/progress.md | yes | Sizes: Small line ("No label"); Sizes: Bar keeps its label |
| progress-39: Let people cancel when it loses nothing | reference/components/progress.md | yes | Best practices: "Give long work a Cancel button"; Behaviour table: Cancel is clicked; Accessibility: "Put Cancel after the label" |
| progress-40: When stopping loses work, offer Pause and confirm the cancel | reference/components/progress.md | yes | Owned by Popover and dialog; linked from Behaviour table: Cancel is clicked |
| progress-41: Let people do other things while work runs | reference/components/progress.md | yes | Behaviour, paragraph after the table: "Work goes on while people visit other pages" |
| progress-42: Show a placeholder at once while content loads | reference/components/progress.md | yes | States: Loading content (--sunken blocks the size of the rows, no shimmer); Specs: Placeholder blocks |
| progress-43: Show what is being done now, not tips | reference/components/progress.md | yes | Variants: Count ("the line under it names the current step") |
| progress-44: Fetch large assets in the background ahead of need | reference/components/progress.md | yes | Behaviour, paragraph: large data is fetched before it is needed when the next step is clear |
| progress-45: A capacity gauge: track, fill, value and both endpoints | reference/components/progress.md | yes | Usage: fifth item; Variants: Meter ($36 of $40, endpoints $0 and $40) |
| progress-46: Continuous style for a large range, discrete for a small count | reference/components/progress.md | yes | Variants: Meter ("A few separate units, such as 4 workers, use a count instead") |
| progress-47: A capacity past a level gets a status label (icon, word, colour) | reference/components/progress.md | yes | Variants: Meter ("a Status label says so"); Owned by Status label, linked there |
| progress-48: Green fill, or tiered red, yellow and green in one bar | reference/components/progress.md | no | Dawid's rule: status always icon plus word plus colour |
| progress-49: Colour gradient on a gauge path | reference/components/progress.md | no | Dawid's rule: status always icon plus word plus colour |
| progress-50: A circular gauge | reference/components/progress.md | no | Dawid's rule: no pills or fully rounded shapes |
| progress-51: A gauge track is solid, not translucent | reference/components/progress.md | yes | Specs: Track row (--rule, #D6D6D6, solid) |
| progress-52: Relevance style not used; rating belongs elsewhere | reference/components/progress.md | yes | Variants: Meter is the only gauge; no relevance style is drawn |
| progress-53: A bar is role="progressbar" with value attributes and text | reference/components/progress.md | yes | Accessibility: "Give a bar role=\"progressbar\"" |
| progress-54: The accessible name says the process | reference/components/progress.md | yes | Accessibility: "Name the bar by its label" |
| progress-55: A running bar leaves out aria-valuenow | reference/components/progress.md | yes | Accessibility: "Leave the value off a running bar" |
| progress-56: Mark a loading region aria-busy | reference/components/progress.md | yes | Owned by Accessibility (states aria-busy on a loading area); linked from Accessibility: "Announce the end, not every step" |
| progress-57: The result that replaces the bar is announced in a live region | reference/components/progress.md | yes | Accessibility: "Announce the end, not every step"; Owned by Accessibility, linked there |
| progress-58: Do not announce each percentage; announce start, steps and end | reference/components/progress.md | yes | Accessibility: "Announce the end, not every step" ("never at each new number") |
| progress-59: A gauge is role="meter" with value attributes and text | reference/components/progress.md | yes | Accessibility: "Give a meter role=\"meter\""; Variants: Meter |
| progress-60: Reduced motion: a still bar that does not read as a value | reference/components/progress.md | yes | States: Reduced motion (a still, faint bar across the whole track); Owned by Motion, linked from Usage |
| progress-61: Fill moves to a new value in 180 ms; with reduced motion it jumps | reference/components/progress.md | yes | Owned by Motion (the fill jumps; no Fill change row here); linked from Usage |
| progress-62: Avoid fast motion: one running pass takes 1.2 s | reference/components/progress.md | yes | Specs: Running segment row (--d-loop, replacing --d-run, 1200 ms) |
| progress-63: No timer hides the progress | reference/components/progress.md | yes | Behaviour table: The work ends ("No timer removes the bar before then") |
| progress-64: Label 13 px 500; value muted, 13 px, tabular figures, at the end | reference/components/progress.md | yes | Specs: Label and Value rows |
| progress-65: No Material colour roles; the bar is hueless | reference/components/progress.md | yes | Specs: Track and Fill rows (--rule and --text); Anatomy |

## Older desktop guides

| Practice | Source note | Followed | Where or reason |
|---|---|---|---|
| 1987-elements-46: Wristwatch or spinning beachball pointer during a lengthy operation. | reference/apple-desktop/1987-elements.md | no | superseded by the current HIG; apple-foundations/loading.md; progress shows in the content, not as a busy pointer |
| 1987-input-and-editing-09: A busy pointer tells the user the system hasn't died | reference/apple-desktop/1987-input-and-editing.md | no | superseded by the current HIG; components/progress.md; inline progress, not a busy cursor alone |
| 1987-input-and-editing-10: Show elapsed progress as a proportion or time remaining, or both | reference/apple-desktop/1987-input-and-editing.md | yes | Variants: Bar; Best practices: "Give the time left in words" |
| 1987-philosophy-53: Animated pointers (wristwatch) show the system is alive during a long process. | reference/apple-desktop/1987-philosophy.md | yes | Usage: the bar, count and line all sit in the content; no busy pointer |
| 1987-windows-and-dialogs-61: A dial shows a value graphically, may be dragged, may add a digital readout | reference/apple-desktop/1987-windows-and-dialogs.md | yes | Anatomy: Value; Variants: Meter ($36 of $40 beside the bar) |
| 1987-windows-and-dialogs-71: A buttonless modal box reports progress and stays long enough to read | reference/apple-desktop/1987-windows-and-dialogs.md | no | superseded by the current HIG; components/progress.md; progress shows inline, with Cancel where it can stop |
| 1992-behaviors-07: An operation longer than a few seconds shows an indicator of estimated total and elapsed time, in ... | reference/apple-desktop/1992-behaviors.md | yes | Best practices: "Give the value as a count with its unit" and "Give the time left in words" |
| 1992-principles-26: Say how long operations take. | reference/apple-desktop/1992-principles.md | yes | Best practices: "Give the time left in words"; Variants: Bar |
| 2009-indicators-text-view-controls-06: Put progress indicators in consistent locations. | reference/apple-desktop/2009-indicators-text-view-controls.md | yes | Behaviour, paragraph after the table: "in the same place every time" |
| 2009-indicators-text-view-controls-07: Three types: determinate bar, indeterminate bar, asynchronous spinner. | reference/apple-desktop/2009-indicators-text-view-controls.md | yes | Variants: Bar and Running bar; Sizes: Small line stands in for the spinner |
| 2009-indicators-text-view-controls-08: Use a determinate bar when the total is known. | reference/apple-desktop/2009-indicators-text-view-controls.md | yes | Usage: first item; Variants: Bar |
| 2009-indicators-text-view-controls-09: Progress must track time accurately (no 90 percent in 5 s then 5 min). | reference/apple-desktop/2009-indicators-text-view-controls.md | yes | Best practices: "Report at an even, true pace" |
| 2009-indicators-text-view-controls-12: Bar height fixed per size; length set by layout; regular and small. | reference/apple-desktop/2009-indicators-text-view-controls.md | yes | Sizes: Bar, 4 px and Small line, 2 px; Specs: Width row |
| 2009-indicators-text-view-controls-13: Bars have separate active and inactive-window appearances. | reference/apple-desktop/2009-indicators-text-view-controls.md | no | outside the desktop-only scope; no inactive-window state is drawn |
| 2009-indicators-text-view-controls-14: Use an indeterminate bar when duration is unknown; switch to determinate once it is known. | reference/apple-desktop/2009-indicators-text-view-controls.md | yes | Usage: second item; Behaviour table: The total becomes known |
| 2009-indicators-text-view-controls-15: Indeterminate bars suit a dialog focused on the process; for part of a window or tight space use ... | reference/apple-desktop/2009-indicators-text-view-controls.md | yes | Usage: fourth item; Sizes: Small line, 2 px, under the control it belongs to |
| 2009-indicators-text-view-controls-19: Do not use the spinner for work that may become determinate; use an indeterminate bar of the same ... | reference/apple-desktop/2009-indicators-text-view-controls.md | yes | Behaviour table: The total becomes known (the running bar shares the bar's shape) |
| 2009-indicators-text-view-controls-24: Continuous capacity is a track with a fill; discrete is a row of equal segments, fully filled or ... | reference/apple-desktop/2009-indicators-text-view-controls.md | yes | Variants: Meter (continuous); Count for a few separate units |
| 2009-indicators-text-view-controls-25: Discrete segments stretch to fit; use continuous if segments get very small. | reference/apple-desktop/2009-indicators-text-view-controls.md | yes | Variants: Meter ("A few separate units, such as 4 workers, use a count instead") |
| 2009-indicators-text-view-controls-27: Set which end is critical: near the maximum (storage) or near the minimum (battery). | reference/apple-desktop/2009-indicators-text-view-controls.md | yes | Variants: Meter (its limit sits at the end that matters, the top of the budget) |
| 2009-macos-experience-23: Move long calculations off the main thread to keep the interface responsive. | reference/apple-desktop/2009-macos-experience.md | yes | Behaviour, paragraph after the table: "Work goes on while people visit other pages" |
| 2009-macos-experience-92: Show progress during long tasks: current stage and time remaining. | reference/apple-desktop/2009-macos-experience.md | yes | Variants: Count (current step); Best practices: "Give the time left in words" |
| 2009-text-icons-pointers-82: A stop control per row for several parallel processes; one in the toolbar for the main process | reference/apple-desktop/2009-text-icons-pointers.md | yes | Best practices: "Give long work a Cancel button"; Behaviour: "One row's action shows its progress in that row only" |
| 2009-user-input-114: A dropped task icon (printing) shows progress | reference/apple-desktop/2009-user-input.md | yes | Usage: first item (a wait with a known total shows a bar) |
| 2009-22: An asynchronous (indeterminate) progress indicator is visible only while active. | reference/apple-desktop/2009.md | yes | Behaviour table: The work ends (the result replaces the bar) |
| 2009-73: A progress indicator shows a task is in progress. | reference/apple-desktop/2009.md | yes | Page intro; Usage |
| 2014-controls-and-views-83: Put progress indicators in a consistent location | reference/apple-desktop/2014-controls-and-views.md | yes | Behaviour, paragraph after the table: "in the same place every time" |
| 2014-controls-and-views-84: Determinate bar fills left to right for a known duration, disappears when complete | reference/apple-desktop/2014-controls-and-views.md | yes | Specs: Width row (the fill grows from the start edge); Behaviour table: The work ends |
| 2014-controls-and-views-85: Progress tracks time accurately (not 90 percent in 5 s then 5 min) | reference/apple-desktop/2014-controls-and-views.md | yes | Best practices: "Report at an even, true pace" |
| 2014-controls-and-views-89: Indeterminate bar for unknown duration; switch to determinate once known | reference/apple-desktop/2014-controls-and-views.md | yes | Behaviour table: The total becomes known |
| 2014-controls-and-views-90: Spinning striped fill for indeterminate progress | reference/apple-desktop/2014-controls-and-views.md | no | superseded by the current HIG; components/progress.md; the running bar moves a plain segment, still under reduced motion |
| 2014-controls-and-views-91: Small spinner where space is constrained or a background task belongs to one control; no label ... | reference/apple-desktop/2014-controls-and-views.md | yes | Sizes: Small line ("No label") |
| 2014-controls-and-views-92: If a process may become determinate, start with an indeterminate bar, not a spinner, because it ... | reference/apple-desktop/2014-controls-and-views.md | yes | Behaviour table: The total becomes known (a running bar, not a spinner) |
| 2014-controls-and-views-93: Capacity indicator for an amount with a fixed minimum and maximum; continuous or discrete segments | reference/apple-desktop/2014-controls-and-views.md | yes | Variants: Meter |
| 2014-controls-and-views-95: Tick marks only on the continuous indicator; label at least the first and last | reference/apple-desktop/2014-controls-and-views.md | yes | Variants: Meter (endpoints $0 and $40 labelled) |
| 2014-drag-keyboard-pointers-19: Show that a drop started a process and report its progress | reference/apple-desktop/2014-drag-keyboard-pointers.md | yes | Usage: first item; Behaviour table |
| 2014-icons-and-images-42: Put an inline stop control next to each running process's progress indicator. | reference/apple-desktop/2014-icons-and-images.md | yes | Best practices: "Give long work a Cancel button" (end of the label row) |
| 2014-technologies-89: Show progress when an action takes time | reference/apple-desktop/2014-technologies.md | yes | Usage: first item |
| 2014-ui-design-basics-39: Use an indicator, optionally with text, to estimate how long a process takes. | reference/apple-desktop/2014-ui-design-basics.md | yes | Anatomy: Label, Value; Best practices: "Give the time left in words" |
| g30-06-87: Use a measured progress bar when length can be predicted, otherwise indeterminate or a checklist | reference/desktop-guides/gnome-3-0-controls.md | yes | Usage: first three items (bar, running bar, count) |
| g30-06-88: A measured bar covers the whole operation, not one step (except a checklist step's own bar) | reference/desktop-guides/gnome-3-0-controls.md | yes | Best practices: "Show one progress for a batch" |
| g30-06-89: Time-remaining bar with text of the time left; estimates may grow | reference/desktop-guides/gnome-3-0-controls.md | yes | Best practices: "Give the time left in words" and "Keep the fill moving forward" (a growing total holds the fill) |
| g30-06-90: Typical-time bar: "almost complete" if overestimated, fill at the end if underestimated | reference/desktop-guides/gnome-3-0-controls.md | yes | Behaviour table: "The estimate was too short" ("Almost done") |
| g30-06-91: Indeterminate bar only when duration cannot be estimated at all | reference/desktop-guides/gnome-3-0-controls.md | yes | Usage: second item ("no known total yet") |
| g30-07-04: Show that processing is in progress and estimate how long lengthy operations take | reference/desktop-guides/gnome-3-0-feedback.md | yes | Best practices: "Give the time left in words" |
| g30-07-15: Open a progress animation as soon as it is needed and close it automatically on completion | reference/desktop-guides/gnome-3-0-feedback.md | yes | Behaviour table: The work ends (the result replaces the bar) |
| g30-07-20: Pick feedback from the duration, blocking and status-area table (Table 7-2) | reference/desktop-guides/gnome-3-0-feedback.md | yes | Owned by Motion; linked from Usage, first item (for when progress shows) |
| g30-01-18: For long operations, show how long it will take. | reference/desktop-guides/gnome-3-0-principles.md | yes | Best practices: "Give the time left in words" |
| g30-03-89: Do not use a checklist window for internal programmatic steps; use sub-operation text instead. | reference/desktop-guides/gnome-3-0-windows.md | yes | Variants: Count (the line under it names the current step) |
| gnc-05-18: Progress bars for tasks over about 30 seconds; spinners for shorter ones. | reference/desktop-guides/gnome-current-patterns-feedback.md | yes | Owned by Motion; linked from Usage, first item (the small line stands in for the spinner) |
| gnc-05-19: The bar shows time remaining, calculated or estimated; pause at 100% with "Almost done" when ... | reference/desktop-guides/gnome-current-patterns-feedback.md | yes | Behaviour table: "The estimate was too short" ("Almost done") and "too long" (the fill jumps ahead) |
| gnc-05-20: Activity (indeterminate) mode only when time cannot be estimated; avoid, especially for long ... | reference/desktop-guides/gnome-current-patterns-feedback.md | yes | Usage: second item ("A wait with no known total yet") |
| gnc-05-22: Staged tasks give one composite estimate; mention stages only if relevant; keep mode changes to a ... | reference/desktop-guides/gnome-current-patterns-feedback.md | yes | Variants: Count (one count, the current step named under it) |
| gnc-05-23: Simultaneous subtasks show one combined bar; per-subtask bars only when needed or when a subtask ... | reference/desktop-guides/gnome-current-patterns-feedback.md | yes | Best practices: "Show one progress for a batch"; Do and don't, third pair |
| gnc-05-26: Show progress inline, close to the item that represents the task. | reference/desktop-guides/gnome-current-patterns-feedback.md | yes | Behaviour: "One row's action shows its progress in that row only"; Sizes: Small line under the control |
| gnc-05-28: Show an indicator when an operation takes more than about three seconds; none under three. | reference/desktop-guides/gnome-current-patterns-feedback.md | yes | Owned by Motion; linked from Usage, first item |
| gnc-05-29: Spinners show no proportion; use for shorter operations; over 30 seconds a progress bar. | reference/desktop-guides/gnome-current-patterns-feedback.md | yes | Owned by Motion; linked from Usage, first item (no spinner: the small line) |
| gnc-05-31: Place a spinner near or inside the related element; one at a time; optional label; long waits add ... | reference/desktop-guides/gnome-current-patterns-feedback.md | yes | Sizes: Small line ("No label", under the control); Best practices: "Give the value as a count with its unit" |
| jlf-06-49: Long operation where users can keep working: show the state of the process. | reference/desktop-guides/java-2001-ch06-behavior.md | yes | Behaviour, paragraph after the table: "Work goes on while people visit other pages" |
| jlf-06-51: Progress bar when users are blocked for more than 6 seconds, and whenever proportion can be ... | reference/desktop-guides/java-2001-ch06-behavior.md | yes | Owned by Motion; linked from Usage, first item |
| jlf-06-52: Status animation when an activity takes 6 seconds or more and only live or not live can be shown. | reference/desktop-guides/java-2001-ch06-behavior.md | yes | Variants: Running bar (label above, runs until the work ends) |
| jlf-06-53: A progress bar fills left to right or bottom to top, with a text message inside, by default the ... | reference/desktop-guides/java-2001-ch06-behavior.md | yes | Specs: Width row; Anatomy: Value (a count; a percentage only without a unit) |
| jlf-06-54: Show time remaining in the bar when it can be estimated accurately ("Two hours and 18 minutes ... | reference/desktop-guides/java-2001-ch06-behavior.md | yes | Best practices: "Give the time left in words" |
| jlf-06-55: When object size or count is known, bar length equals total units of work. | reference/desktop-guides/java-2001-ch06-behavior.md | yes | Best practices: "Give the value as a count with its unit"; Variants: Bar |
| jlf-06-56: Update the progress bar at least every 4 seconds; hold at 99 percent if overestimated; the ... | reference/desktop-guides/java-2001-ch06-behavior.md | yes | Best practices: "Keep the fill moving forward" (the fill holds); the 4 s update interval is not stated |
| jlf-06-57: Use the most accurate form of progress available (time, proportion, objects remaining). | reference/desktop-guides/java-2001-ch06-behavior.md | yes | Best practices: "Give the value as a count with its unit"; "Give the time left in words" |
| jlf-06-58: A progress bar is not interactive; use a slider to set a value in a range. | reference/desktop-guides/java-2001-ch06-behavior.md | yes | Accessibility: "Put Cancel after the label" (the only part that takes focus); the bar is not interactive |
| jlf-06-59: Status animation loops until the operation finishes or the user stops it; pair it with a different ... | reference/desktop-guides/java-2001-ch06-behavior.md | yes | Variants: Running bar ("runs along the track until the work ends") |
| jlf-08-30: Where delays are common build a progress bar into the primary window. | reference/desktop-guides/java-2001-ch08-dialog-boxes.md | yes | Behaviour: "A wait for a whole page is one bar at the top of the content" |
| w95-07-181: A progress indicator shows percent complete as a bar filling left to right for lengthy operations. | reference/desktop-guides/windows-1995-ch07-menus-controls-toolbars.md | yes | Variants: Bar |
| w95-07-182: A progress indicator is non-interactive; explanatory text goes outside the control. | reference/desktop-guides/windows-1995-ch07-menus-controls-toolbars.md | yes | Anatomy: Label above the track, outside the bar; Accessibility: only Cancel takes focus |
| w95-11-100: Link updating shows a progress message with a percentage and a Stop button that halts further ... | reference/desktop-guides/windows-1995-ch11-ole-objects.md | yes | Best practices: "Give long work a Cancel button"; Behaviour table: Cancel is clicked |
| w99-02-18: During processing, show the state and how to cancel; never a dead screen; users tolerate only a few ... | reference/desktop-guides/windows-1999-ch02-design-principles.md | yes | Behaviour table: Cancel is clicked; Owned by Motion, linked from Usage |
| w99-08-199: A progress indicator shows the percentage of a long operation as a bar that fills left to right; it ... | reference/desktop-guides/windows-1999-ch08-menus-controls-toolbars.md | yes | Variants: Bar |
| w99-08-200: Use a progress indicator for long or background work in addition to the busy pointer; choose its ... | reference/desktop-guides/windows-1999-ch08-menus-controls-toolbars.md | yes | Behaviour, paragraph after the table: "in the same place every time"; Owned by Motion |
| w99-08-201: Text for a progress indicator sits outside the bar. | reference/desktop-guides/windows-1999-ch08-menus-controls-toolbars.md | yes | Anatomy: Label and Value sit above the track, outside it |
| w99-11-59: Installer shows a progress indicator | reference/desktop-guides/windows-1999-ch11-integrating-with-the-system.md | yes | Usage: first item |
| w99-12-111: Conversion runs with minimal UI: no primary window of the converter, a progress message with ... | reference/desktop-guides/windows-1999-ch12-ole-objects.md | yes | Best practices: "Give long work a Cancel button"; Variants: Bar |
| w99-12-124: Progress message "Updating links... #% complete." | reference/desktop-guides/windows-1999-ch12-ole-objects.md | yes | Best practices: "Say what is running"; "Give the value as a count with its unit" |
| w99-13-28: Use the status bar for progress of background processes so the window is not obscured | reference/desktop-guides/windows-1999-ch13-user-assistance.md | no | superseded by the current HIG; components/progress.md; background work keeps its progress where it started |
