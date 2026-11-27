---
session_id:
  - 702eec7a-648c-49b5-bac2-3e5dde9cdd4a
component: progress
title: Progress
sources:
  apple:
    - title: Progress indicators
      url: https://developer.apple.com/design/human-interface-guidelines/progress-indicators
    - title: Gauges (and macOS level indicators)
      url: https://developer.apple.com/design/human-interface-guidelines/gauges
    - title: Loading
      url: https://developer.apple.com/design/human-interface-guidelines/loading
    - title: Accessibility (Reduce Motion passage)
      url: https://developer.apple.com/design/human-interface-guidelines/accessibility
  material:
    - title: Progress indicators – overview
      url: https://m3.material.io/components/progress-indicators/overview
    - title: Progress indicators – specs
      url: https://m3.material.io/components/progress-indicators/specs
    - title: Progress indicators – guidelines
      url: https://m3.material.io/components/progress-indicators/guidelines
    - title: Progress indicators – accessibility
      url: https://m3.material.io/components/progress-indicators/accessibility
    - title: Loading indicator – overview
      url: https://m3.material.io/components/loading-indicator/overview
    - title: Loading indicator – specs
      url: https://m3.material.io/components/loading-indicator/specs
    - title: Loading indicator – guidelines
      url: https://m3.material.io/components/loading-indicator/guidelines
    - title: Loading indicator – accessibility
      url: https://m3.material.io/components/loading-indicator/accessibility
    - title: Linear progress indicator tokens
      url: https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-linear-progress-indicator.scss
    - title: Circular progress indicator tokens
      url: https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-comp-circular-progress-indicator.scss
---

# Progress: reference notes

Progress shows that work is under way and, when it can, how much is done: a bar for one long task, a count for a set of
steps. This system draws bars only (a determinate bar with a value, a running bar with no total, and a count in words);
it draws no spinner. Apple's Progress indicators page is the main source, with Loading (what to show while content
arrives) and Gauges (an amount in a range, including macOS level indicators and capacity gauges, which are amounts, not
progress). Material's Progress indicators (linear and circular) and Loading indicator pages give thresholds, anatomy and
measurements. The system's own page is `page("progress", ...)` in `design/guide/pages_components.py` (lines 819 to 895,
with `_bar`) and the `c-prog`, `c-progress` classes in `design/guide/tokens-components.css` and `components.extra.css`
(lines 162 to 169). The motion page owns "waiting shows progress" and durations.

## Apple

### Usage

- **Progress indicators page.** Progress indicators "let people know that your app isn't stalled while it loads content
  or performs lengthy operations". Some also let people estimate how long they have to wait. "All progress indicators
  are transient, appearing only while an operation is ongoing and disappearing after it completes."
- Two types by whether the duration is known: **determinate** (a task with a well-defined duration, such as a file
  conversion) and **indeterminate** (unquantifiable tasks, such as loading or synchronising complex data).
- A determinate indicator fills a linear or circular track: **progress bars** fill from the leading to the trailing side;
  **circular progress indicators** fill clockwise. An indeterminate indicator, also called an **activity indicator**, is
  an animated image; every platform supports a circular image that appears to spin, and macOS also supports an
  indeterminate bar.
- **Loading page.** "The best content-loading experience finishes before people become aware of it." For loads that take
  "more than a moment or two", use progress indicators; "determinate when you know how long loading will take,
  indeterminate when you don't".
- **Gauges page.** "A gauge displays a specific numerical value within a range of values." macOS also has level
  indicators (capacity, rating, relevance). These show an amount, not the progress of work.

### Anatomy

- Progress bar: a track and a fill from leading to trailing. Circular indicator: a track that fills clockwise.
  Activity indicator (spinner): an animated image.
- Gauge: a circular or linear path mapping the current value to a point. A standard gauge shows an indicator at the value;
  a capacity gauge shows a fill that stops at the value. The accessory variant echoes watchOS complications.
- macOS level indicator, capacity style: **continuous** (a horizontal translucent track that fills with a solid bar) or
  **discrete** (a horizontal row of separate, equally sized rectangular segments; the number of segments equals the total
  capacity; segments "fill completely, never partially"). Default fill colour is green.

### Variants and styles

- Progress: determinate bar, determinate circle, indeterminate circle (spinner), indeterminate bar (macOS).
- Gauges: standard and capacity styles; circular and linear; accessory variant.
- Level indicators (macOS): capacity (discrete or continuous), rating (see Rating indicators), relevance ("rarely used";
  a shaded horizontal bar, for example the relevance of search results).
- Tiered fill: the capacity indicator can show a sequence of colours in one bar (Apple's example: leftmost one-eighth
  red, next three-eighths yellow, next one-quarter green, last one-quarter unfilled).

### States

- Determinate: 0 to 100 percent, then removed. Indeterminate: animating until the work ends or a total is known.
- A stalled process: "provide feedback that helps people understand the problem and what they can do about it".
- Capacity fill colour can change at levels (very low, very high, just past the middle).

### Behaviour

- Indeterminate to determinate: when a process reaches a point where its duration can be determined, switch.
- Never switch from the circular style to the bar style (or back); they are different shapes and sizes.
- A process can be halted: Cancel, plus Pause when interrupting has side effects.
- A refresh control (iOS, iPadOS) is a specialised activity indicator, hidden until someone drags a view down.
- watchOS: avoid indeterminate indicators; reassure people they will be notified.

### Best practices

Progress indicators page:

- **When possible, use a determinate progress indicator.** "An indeterminate progress indicator shows that a process is
  occurring, but it doesn't help people estimate how long a task will take. A determinate progress indicator can help
  people decide whether to do something else while waiting, restart the task at a different time, or abandon the task."
- **Be as accurate as possible when reporting advancement in a determinate indicator.** "Consider evening out the pace of
  advancement... Showing 90 percent completion in five seconds and the last 10 percent in 5 minutes can make people
  wonder if your app is still working and can even feel deceptive."
- **Keep progress indicators moving so people know something is continuing to happen.** "People tend to associate a
  stationary indicator with a stalled process or a frozen app. If a process stalls for some reason, provide feedback that
  helps people understand the problem and what they can do about it."
- **When possible, switch a progress bar from indeterminate to determinate.**
- **Don't switch from the circular style to the bar style.**
- **If it's helpful, display a description that provides additional context for the task.** "Be accurate and succinct.
  Avoid vague terms like *loading* or *authenticating* because they seldom add value."
- **Display a progress indicator in a consistent location**, across platforms or within or between apps.
- **When it's feasible, let people halt processing.** If they can interrupt without negative side effects, include a
  Cancel button. If interrupting might cause negative side effects, such as losing the downloaded portion of a file,
  "it can be useful to provide a Pause button in addition to a Cancel button".
- **Let people know when halting a process has a negative consequence.** If cancelling loses progress, provide an alert
  with an option to confirm the cancellation or resume.

Loading page:

- **Show something as soon as possible.** If people must wait before anything shows, "they can interpret the lack of
  content as a problem". Show "placeholder text, graphics, or animations as content loads, replacing these elements as
  content becomes available".
- **Let people do other things while they wait.** Load in the background.
- **If loading takes an unavoidably long time, give people something interesting to view while they wait** (gameplay hints,
  tips, new features). Gauge the remaining time accurately.
- **Improve installation and launch time by downloading large assets in the background** (Background Assets framework).
- **Clearly communicate that content is loading and how long it might take.** "Ideally, content displays instantly, but for
  situations where loading takes more than a moment or two," use a progress indicator; determinate when the length is
  known, indeterminate when not.
- **For games, consider a custom loading view.** (Games only.)

Gauges page:

- **Write succinct labels that describe the current value and both endpoints of the range.** VoiceOver reads the visible
  labels.
- **Consider filling the path with a gradient** to communicate purpose (hot to cold). (macOS note below for level indicators.)

### Do and don't

- Do: use determinate when you can; even out the pace; keep moving; switch to determinate when the total is known;
  describe the task briefly; put it in a consistent place; offer Cancel and, when needed, Pause; warn when cancelling
  loses progress; show content or placeholders at once.
- Don't: jump from the circular style to the bar style; show 90 percent fast and the last 10 percent slowly; use vague
  words (*loading*, *authenticating*); leave a stationary indicator with no explanation; make people wait for a blank
  screen.

### Measurements

- Apple gives no size, thickness, stroke or spacing for progress indicators or gauges.
- Time thresholds: "more than a moment or two" for showing a progress indicator (Loading page). No seconds given.
- Pace example: 90 percent in five seconds and 10 percent in 5 minutes is the example to avoid.
- Level indicator capacity example: red one-eighth, yellow three-eighths, green one-quarter, unfilled one-quarter.
- Reduce Motion (Accessibility page): "reduce automatic and repetitive animations, including zooming, scaling, and
  peripheral motion"; tighten springs, track animations to gestures, avoid animating depth changes in z layers.

### Accessibility

- **Gauges**: VoiceOver reads the visible labels; write labels for the current value and both endpoints.
- **Reduce Motion**: people prone to dizziness or epileptic episodes turn on Reduce Motion; respond by reducing automatic
  and repetitive animations. "Be cautious with fast-moving and blinking animations."
- **Time-boxed elements**: minimise elements that auto-dismiss on a timer; prefer dismissing with an explicit action.
- Progress is transient, so a finished state must show the result somewhere that stays.

### macOS

- An indeterminate indicator can be a bar or a spinner; both are animated. The indeterminate bar is a full bar whose fill
  animates "to cycle through various shade changes".
- **Prefer an activity indicator (spinner) to communicate the status of a background operation or when space is
  constrained.** Spinners are small and unobtrusive: good for asynchronous background tasks, for small areas such as inside
  a text field, or next to a control such as a button.
- **Avoid labelling a spinning progress indicator**: it usually appears when people start a process, so a label is
  unnecessary.
- **Level indicators** (see Gauges): capacity (continuous or discrete), rating, relevance. **Consider using the continuous
  style for large ranges** (many segments become too small). **Consider changing the fill colour to inform people about
  significant parts of the range** (default is green; change when the value reaches very low, very high or just past the
  middle; change the whole indicator or use the tiered state).

### Other platforms

- iOS, iPadOS: refresh content controls (pull down to reload a list); perform automatic content updates; supply a short
  title only if it adds value; `UIRefreshControl`.
- tvOS, visionOS: no additional considerations.
- watchOS: indicators in white over the scene colour (tint can change); bar, circular and spinner styles; avoid indeterminate
  indicators and loading indicators where possible; show one only if content needs a second or two to load.

### Rules in full

Every rule the page states as a bold lead, word for word with its explanation, from the page body and its macOS section (other platforms are summarised above).

#### Progress indicators (https://developer.apple.com/design/human-interface-guidelines/progress-indicators)

*Best practices*

- **When possible, use a determinate progress indicator.** An indeterminate progress indicator shows that a process is occurring, but it doesn’t help people estimate how long a task will take. A determinate progress indicator can help people decide whether to do something else while waiting for the task to complete, restart the task at a different time, or abandon the task.
- **Be as accurate as possible when reporting advancement in a determinate progress indicator.** Consider evening out the pace of advancement to help people feel confident about the time needed for the task to complete. Showing 90 percent completion in five seconds and the last 10 percent in 5 minutes can make people wonder if your app is still working and can even feel deceptive.
- **Keep progress indicators moving so people know something is continuing to happen.** People tend to associate a stationary indicator with a stalled process or a frozen app. If a process stalls for some reason, provide feedback that helps people understand the problem and what they can do about it.
- **When possible, switch a progress bar from indeterminate to determinate.** If an indeterminate process reaches a point where you can determine its duration, switch to a determinate progress bar. People generally prefer a determinate progress indicator, because it helps them gauge what’s happening and how long it will take.
- **Don’t switch from the circular style to the bar style.** Activity indicators (also called *spinners*) and progress bars are different shapes and sizes, so transitioning between them can disrupt your interface and confuse people.
- **If it’s helpful, display a description that provides additional context for the task.** Be accurate and succinct. Avoid vague terms like *loading* or *authenticating* because they seldom add value.
- **Display a progress indicator in a consistent location.** Choosing a consistent location for a progress indicator helps people reliably find the status of an operation across platforms or within or between apps.
- **When it’s feasible, let people halt processing.** If people can interrupt a process without causing negative side effects, include a Cancel button. If interrupting the process might cause negative side effects — such as losing the downloaded portion of a file — it can be useful to provide a Pause button in addition to a Cancel button.
- **Let people know when halting a process has a negative consequence.** When canceling a process results in lost progress, it’s helpful to provide an alert that includes an option to confirm the cancellation or resume the process.

*Platform considerations > macOS*

- **Prefer an activity indicator (spinner) to communicate the status of a background operation or when space is constrained.** Spinners are small and unobtrusive, so they’re useful for asynchronous background tasks, like retrieving messages from a server. Spinners are also good for communicating progress within a small area, such as within a text field or next to a specific control, such as a button.
- **Avoid labeling a spinning progress indicator.** Because a spinner typically appears when people initiate a process, a label is usually unnecessary.

#### Gauges (https://developer.apple.com/design/human-interface-guidelines/gauges)

*Best practices*

- **Write succinct labels that describe the current value and both endpoints of the range.** Although not every gauge style displays all labels, VoiceOver reads the visible labels to help people understand the gauge without seeing the screen.
- **Consider filling the path with a gradient to help communicate the purpose of the gauge.** For example, a temperature gauge might use colors that range from red to blue to represent temperatures that range from hot to cold.

*Platform considerations > macOS*

- **Continuous.** A horizontal translucent track that fills with a solid bar to indicate the current value.
- **Discrete.** A horizontal row of separate, equally sized, rectangular segments. The number of segments matches the total capacity, and the segments fill completely — never partially — with color to indicate the current value.
- **Consider using the continuous style for large ranges.** A large value range can make the segments of a discrete capacity indicator too small to be useful.
- **Consider changing the fill color to inform people about significant parts of the range.** By default, the fill color for both capacity indicator styles is green. If it makes sense in your app, you can change the fill color when the current value reaches certain levels, such as very low, very high, or just past the middle. You can change the fill color of the entire indicator or you can use the tiered state to show a sequence of several colors in one indicator, as shown below.

#### Loading (https://developer.apple.com/design/human-interface-guidelines/loading)

*Best practices*

- **Show something as soon as possible.** If you make people wait for loading to complete before displaying anything, they can interpret the lack of content as a problem with your app or game. Instead, consider showing placeholder text, graphics, or animations as content loads, replacing these elements as content becomes available.
- **Let people do other things in your app or game while they wait for content to load.** Loading content in the background helps give people access to other actions. For example, a game could load content in the background while players learn about the next level or view an in-game menu. For developer guidance, see Improving the player experience for games with large downloads.
- **If loading takes an unavoidably long time, give people something interesting to view while they wait.** For example, you might provide gameplay hints, display tips, or introduce people to new features. Gauge the remaining loading time as accurately as possible to help you avoid giving people too little time to enjoy your placeholder content or having so much time that you need to repeat it.
- **Improve installation and launch time by downloading large assets in the background.** Consider using the Background Assets framework to schedule asset downloads — like game level packs, 3D character models, and textures — to occur immediately after installation, during updates, or at other nondisruptive times.

*Showing progress*

- **Clearly communicate that content is loading and how long it might take to complete.** Ideally, content displays instantly, but for situations where loading takes more than a moment or two, you can use system-provided components — called *progress indicators* — to show that loading is ongoing. In general, you use a *determinate* progress indicator when you know how long loading will take, and you use an *indeterminate* progress indicator when you don’t. For guidance, see Progress indicators.
- **For games, consider creating a custom loading view.** Standard progress indicators work well in most apps, but can sometimes feel out of place in a game. Consider designing a more engaging experience by using custom animations and elements that match the style of your game.

## Material

### Usage

- **Progress indicators** "show the status of a process in real time" for ongoing processes "such as loading an app,
  submitting a form, or saving updates". Two variants: linear and circular.
- **Group**: "When multiple items are loading, use a single progress indicator to show progress for the group. Don't add
  progress indicators to every activity."
- **Wait-time thresholds** (both progress and loading pages):

  | Expected wait time | Recommendation |
  |---|---|
  | Instant (under 200 ms) | No indicator: display the content immediately |
  | Short (between 200 ms and 5 s) | Loading indicator |
  | Long (over 5 s) | Progress indicator |

  If the wait is very long, consider letting people navigate away while the process finishes.
- **Loading indicator** (M3 Expressive, May 2025): "best for indicating a short, indeterminate wait time"; recommended
  as a replacement for indeterminate circular progress indicators; "always reflect an ongoing process and are never simply
  decorative"; used in pull-to-refresh (Jetpack Compose only); not for processes that go from indeterminate to
  determinate; uses animation to "grab attention, mitigate perceived latency".
- Use the same variant for a process everywhere: "if refreshing uses a circular indicator in one place, it should use
  circular indicators everywhere."
- **Linear** indicators are best placed on the edge of a container; **circular** indicators are best centred in an
  element.

### Anatomy

- Progress indicator: active indicator (progress so far), track, stop indicator.
- **Active indicator**: grows and shrinks along the track repeatedly when indeterminate. Linear animates from leading to
  trailing; circular from the top, clockwise. "The active indicator appears as soon as progress begins. At low percentages
  ... this should appear as a dot to help people understand that there's progress underway." Two shapes: flat or wavy.
- **Stop indicator**: "a 4dp circle that marks the end of a linear determinate progress indicator"; not used for
  indeterminate or circular. Required if the track has less than 3:1 contrast with its container or the surface behind it.
- Loading indicator: active indicator (morphs shape) and an optional container (a circle). When contained, the active
  indicator changes from `primary` to `on-primary-container`. Show the container when the indicator sits over other
  content, and with pull-to-refresh.

### Variants and styles

- Behaviour: determinate (default) and indeterminate. Thickness: default fixed 4 dp (M3); configurable (Expressive).
  Shape: flat (default) or wavy (Expressive, Aug 2024). Wavy uses amplitude (centre of rest to centre of peak) and
  wavelength (distance between adjacent peaks); wave increases the container height; at very small sizes it is less
  visible; the wave scales with size.
- Dec 2023 (non-text contrast): added an end stop indicator, higher contrast between track and active indicator, new
  motion, and rounded corners. M2 was "boxier, neutral".
- Loading indicator: default and contained configurations (M3 Expressive only).

### States

- Determinate: 0% to 100%; indeterminate: moving. A linear indicator changes from indeterminate to determinate while a
  screen loads (Material's example).
- Pull-to-refresh: the loading indicator passes a threshold before refresh starts; reversing past the threshold cancels;
  it stays until the refresh completes and new content shows.

### Behaviour

- **Indeterminate to determinate**: "As more information about a process becomes available, a progress indicator should
  change from indeterminate to determinate." Do not transition a loading indicator into a determinate progress indicator.
- **Placement**: linear along the edge of a container that is loading (at the edge that animates, or in the middle); a
  single indicator at the top of a page for the whole group; attached to a card for card content; on the expanding edge of
  an expanding card. Circular centred on the container or page that is loading (a button, a card). When loading more items,
  place the circular indicator in the empty space where new content will appear, not over existing content (a loading
  indicator also works).
- **In buttons**: a circular indicator in a button shows its action is in progress; in very small buttons use the flat
  shape; "change the active indicator color to be the same color as the button's icon or label text, and remove the
  track"; use circular indicators "for short, indeterminate activities under 5 seconds"; don't apply to every button in a list.
- **Loading indicator placement**: centred on the page or container while loading; in the empty space where new content
  will appear; inside buttons that take a few seconds to take effect; to show progress without taking up much space.
- **Pull-to-refresh** (Android): a touch gesture; "pull-to-refresh interactions can't be accessible by just swiping":
  provide a single-pointer alternative, such as a refresh button in a menu or beside the content; keep the indicator in
  view until the refresh ends; do not scroll it off screen.
- **Right-to-left**: mirror linear indicators horizontally; circular indicators need no mirroring.
- **Large screens**: circular indicators have flexible sizes from 24 dp to 240 dp; "reserve very large progress indicators
  for large and extra-large windows, such as desktop"; linear indicators adjust to the width of their element, "shouldn't be
  used in any elements smaller than 40dp", and keep 4 dp minimum padding on each end (modifiable). The linear indicator is
  inset 4 dp from the edge of the screen. "The linear progress indicator should always span the width of the UI element
  it's placed within."

### Best practices

- Show one indicator for a group; do not show one per activity.
- Match the indicator to the expected wait time (table above).
- Use the same variant for the same process throughout the product.
- Use determinate indicators only when they accurately represent what is measured.
- Show the active indicator from the start of progress; a dot at low percentages.
- Keep a stop indicator unless the track has at least 3:1 contrast with every surrounding surface.
- Colour: in a button, use the label or icon colour and no track so there is at least 3:1 contrast; elsewhere the active
  indicator and stop indicator need at least 3:1 against most backgrounds.
- Use a loading indicator (not a progress indicator) for 200 ms to 5 s; do not switch it to a determinate indicator; use the
  container over content.
- Give the indicator an accessibility label that names the process and the content: "Loading news article", "Refreshing page".

### Do and don't

- Do: indicate overall progress of a group; use a stop indicator in a low-contrast container; transition indeterminate to
  determinate; use circular indicators for short indeterminate activities under 5 s; ensure 3:1 contrast between indicator and
  the surface it is on; keep the loading indicator in view until the activity finishes; transition indeterminate progress to
  determinate progress.
- Don't: show the progress of each activity in a group; remove the stop indicator when any adjacent surface is below 3:1;
  apply indicators to every button in a list; transition a loading indicator to a determinate one; scroll the loading
  indicator off screen; exceed the 24 to 240 dp range.

### Measurements

| Attribute | Value |
|---|---|
| Linear track thickness (M3) | 4 dp fixed (configurable in Expressive; thicker sample variants are shown only in images) |
| Linear active indicator height (token) | 4 px |
| Stop indicator | 4 dp circle |
| Linear inset from screen edge | 4 dp (minimum padding at each end 4 dp, can be modified) |
| Linear minimum element size | not used in elements under 40 dp |
| Circular size range | 24 dp to 240 dp (token default 48 px) |
| Circular stroke (token) | 4 px |
| Loading indicator default size | 48 dp; shape container 38 dp; range 24 to 240 dp; ratio between container and active indicator stays the same |
| Thresholds | under 200 ms none; 200 ms to 5 s loading indicator; over 5 s progress indicator |
| Circular in button | for activities under 5 s |

### Accessibility

- Use cases: navigate to the indicator and understand what progress it communicates; for the loading indicator also start
  a refresh without a gesture.
- **Contrast**: the active indicator has at least 3:1 against most backgrounds; the stop indicator too; the loading indicator
  3:1 against container and surface colours (the container itself need not). In a component such as a button, 3:1 against that
  component.
- **Label and role**: "Use the **progress bar** accessibility role, and write an accessibility label that describes the
  purpose of the progress indicator. The label should include the process, such as 'loading,' and the affected content, such
  as a page, article, or episode." Examples: "Loading news article", "Refreshing page", "Loading my episodes"
  (indeterminate).
- Material gives no `aria-valuenow`, live-region or reduced-motion text on these pages.

### Tokens

Linear (`_md-comp-linear-progress-indicator.scss`): active indicator `primary`, height 4 px, shape `corner-none`; track
`surface-container-highest`, height 4 px, shape `corner-none`; four-colour variant `primary`, `primary-container`,
`tertiary`, `tertiary-container`. (The tab text says M3 corners are rounded; the token file sets `corner-none`. The tab is
the current site: rounded.) The tab's colour roles: active indicator and stop indicator `primary`, track `secondary-container`.

Circular (`_md-comp-circular-progress-indicator.scss`): active indicator `primary`, width 4 px, shape `corner-none`, size 48
px; the same four-colour set.

Loading indicator: single token set (colour, size, shape); default active indicator `primary` and the contained variant `on-primary-container` on
`primary-container`; size 48 dp with a 38 dp container (the token file is not in the set provided).

System tokens: `sys-shape` (corner-none 0, corner-full 9999 px), `sys-motion` (durations short1 50 ms to extra-long4
1000 ms; easing emphasised, linear), `sys-state`, `sys-typescale`, `sys-elevation`.

### Do, don't and caution in full

Every Do, Don't and Caution caption on the tabs this note reads in full, word for word.

#### progress-indicators/guidelines (https://m3.material.io/components/progress-indicators/guidelines)

- Do: Indicate overall progress of a group of items
- Don't: Don’t show the progress of each activity in a group
- Do: Use a stop indicator when placing the progress indicator inside a container with low contrast
- Caution: Only remove the end stop indicator if there's a visual contrast of at least 3:1 with surrounding surfaces
- Do: Use circular indicators for short, indeterminate activities under 5 seconds
- Don't: Avoid applying progress indicators to every button in a list

#### progress-indicators/accessibility (https://m3.material.io/components/progress-indicators/accessibility)

- Do: Ensure the indicator’s color provides at least 3:1 contrast against the surface it's on
- Don't: Avoid using a color below 3:1 contrast
- Do: Only remove the stop indicator when the linear progress indicator has at least a 3:1 color contrast with surrounding containers and surfaces
- Don't: Avoid removing the stop indicator if any adjacent containers or surfaces are below the 3:1 color contrast

#### loading-indicator/guidelines (https://m3.material.io/components/loading-indicator/guidelines)

- Do: Transition from an indeterminate progress indicator to a determinate progress indicator
- Don't: Avoid transitioning from a loading indicator to a determinate progress indicator
- Do: Keep the loading indicator in view until the activity is completed to provide status of the refresh activity
- Don't: Don’t scroll the loading indicator off-screen, as it hides the status of the refresh activity. It could imply that the refresh activity is associated with a specific component, such as a card, instead of the entire screen.

#### loading-indicator/accessibility (https://m3.material.io/components/loading-indicator/accessibility)

- Do: Ensure at least 3:1 contrast between the indicator and the surface it's on
- Don't: Avoid using when the contrast is under 3:1

## Where they agree

- Show progress for anything that takes more than a moment (Apple "more than a moment or two"; Material "200 ms").
- Prefer determinate when a total is known, and switch from indeterminate to determinate when it becomes known.
- Use one shape for a process throughout (Apple: don't switch circular to bar; Material: same variant everywhere).
- Name the task: Apple "avoid vague terms like loading"; Material labels "Loading news article".
- Keep the indicator in a consistent place (Apple); on the edge of what is loading (Material).
- Progress can be moved aside while people do other things (Apple "do other things while they wait"; Material "navigate away").

## Where they differ

- **Spinners.** Apple prefers a spinner for background tasks and small spaces on macOS and says not to label it; Material
  says circular indicators are for centring in a container or button and now recommends the shape-morphing loading
  indicator for short waits. This system draws no spinner; for a constrained space it uses the 2 px running line of the
  button's loading state, and a running bar elsewhere.
- **Thresholds.** Apple gives "more than a moment or two"; Material gives 200 ms and 5 s. The system takes Material's numbers.
- **Cancel and Pause.** Apple names Cancel, Pause and a confirming alert; Material's progress pages say nothing.
  The system follows Apple.
- **Time remaining and percentages.** Neither source gives a format. The page gives a count with its unit.
- **Shape.** Material rounds track ends and draws a 4 dp circle stop indicator, a dot at low percentages and a wavy active
  indicator; Apple's bar is a plain filled track. The system draws square ends.
- **Gauges and level indicators.** Apple has them; Material has none (sliders and progress are not amounts in a range).
- **Text and token disagree.** The progress indicators tab (Dec 2023) says "Rounded corners"; the token file sets
  `corner-none`. The tab says the track colour is `secondary-container`; the token file says `surface-container-highest`.
  The tab is quoted as the current site.
- **Contrast.** Material requires the active indicator at 3:1 and the stop indicator unless the track passes 3:1; Apple
  gives no figure. The system's track (`--rule`, #D6D6D6) measures 1.45:1 on `--surface`, so it would need the stop mark.

## Pages read

Apple (JSON converted to Markdown):

- Progress indicators: https://developer.apple.com/design/human-interface-guidelines/progress-indicators (read in full)
- Gauges: https://developer.apple.com/design/human-interface-guidelines/gauges (read in full; includes the macOS level indicators)
- Loading: https://developer.apple.com/design/human-interface-guidelines/loading (read in full)
- Accessibility: https://developer.apple.com/design/human-interface-guidelines/accessibility (foundation page; searched for Reduce Motion and time-boxed elements; passages quoted)

Material tabs (via r.jina.ai; all load with text, the token tables are drawn by script):

- Progress indicators: overview, specs, guidelines, accessibility (read in full)
- Loading indicator: overview, specs, guidelines, accessibility (read in full)

Material token files (read in full): `linear-progress-indicator.scss`, `circular-progress-indicator.scss`, `sys-motion.scss`,
`sys-shape.scss`, `sys-state.scss`, `sys-typescale.scss`, `sys-elevation.scss`. There is no loading-indicator token file in
the set; its size (48 dp with a 38 dp container) comes from the specs tab text.

The system today: `page("progress", ...)` (lines 819 to 895) with `_bar` and `_prog_hero` in `design/guide/pages_components.py`; the
`c-prog`, `c-progress` and `c-progress-fill` rules in `design/guide/components.extra.css` (lines 162 to 169), `c-run` and
`c-btn.loading` in `design/guide/tokens-components.css` (lines 104 to 105), and the tokens `--size-progress` (4 px) and `--d-run`
(1200 ms) in `components.extra.css`.

Not stated by either source: a time-remaining format (row 13); announcement frequency (row 58); `aria-busy` and `role="meter"`
(rows 56, 59; WAI-ARIA); a toolbar placement rule (row 20). Contrast figures (`--rule` on `--surface` 1.45:1; `--text` on
`--rule` 12.7:1) were computed from the hex values in `tokens-components.css`.

## For this system

| ID | Practice | Verdict | How, or why left | Source | Guide page |
|---|---|---|---|---|---|
| progress-01 | Show nothing for a wait under 200 ms; show progress for any wait of 200 ms or more | adapt | Apple says "more than a moment or two"; Material gives 200 ms. The motion page owns "waiting shows progress"; this page states the thresholds | Apple loading#Showing progress; Material progress-indicators/guidelines#Usage | progress |
| progress-02 | For a wait over 5 s use a bar with a value if a total can be known; a running bar only until then | adapt | Material's 5 s line sends long waits to progress indicators; for 200 ms to 5 s the running bar stands where Material uses a loading indicator | Material progress-indicators/guidelines; Material loading-indicator/guidelines | progress |
| progress-03 | Use a determinate bar whenever the amount is known; a running bar only when it is not | adopt | Variants: Bar and Running bar | Apple progress-indicators#Best practices | progress |
| progress-04 | A determinate bar reports progress accurately and at an even pace; never run to 90% quickly and then stall | adopt | Fill follows the measured value; add a line to Best practices | Apple progress-indicators#Best practices | progress |
| progress-05 | Keep progress moving; if the work stalls, say what happened and what to do | adopt | A stalled bar gets an inline message beside it | Apple progress-indicators#Best practices | progress |
| progress-06 | The fill never moves backwards; if the total grows, the value text says so and the fill holds | adopt | Best practices "Keep the fill moving forward" | Apple progress-indicators#Best practices (accuracy, even pace) | progress |
| progress-07 | When the total becomes known, a running bar becomes a determinate bar in the same place and shape | adopt | Behaviour section; the running bar and the bar share the track | Apple progress-indicators#Best practices; Material progress-indicators/guidelines | progress |
| progress-08 | Use one shape for a process everywhere in the product; the system uses the bar only | adopt | No spinner is drawn, so Apple's "don't switch circular to bar" is met | Apple progress-indicators#Best practices; Material progress-indicators/guidelines#Usage | progress |
| progress-09 | A bar for one long task, a count for a few separate steps ("3 of 4 checks") | adopt | Variants: Bar, Running bar, Count | Material progress-indicators/guidelines#Usage (one indicator for a group) | progress |
| progress-10 | Show one progress for a group of items, not one per item | adopt | A batch of sessions shows one bar and a count | Material progress-indicators/guidelines#Usage | progress |
| progress-11 | Say what is running in words ("Indexing sessions"); never "Loading" or "Authenticating" | adopt | Label above the bar; best practice 1 | Apple progress-indicators#Best practices; Material progress-indicators/accessibility | writing |
| progress-12 | Give the value as a count with its unit ("1,240 of 2,000 sessions"); use a percentage only when there is no countable unit | adopt | Value at the end of the label row, tabular figures | Apple progress-indicators (helps people estimate); System `_bar` | progress |
| progress-13 | When a time remaining is known, show it in words beside the value ("About 2 minutes left"), updated no faster than once a second and never jumping back | adapt | Apple says determinate indicators help people estimate the wait; neither source gives a format, so this is the page's rule | Apple progress-indicators#Best practices | progress |
| progress-14 | Put the label and value above the track: label at the start, value at the end; track below, 8 px apart | adopt | `c-prog-head`; `--s2` | System `c-prog` | progress |
| progress-15 | Show progress in a consistent place for the same kind of work | adopt | Page lists the places in rows 16 to 20 | Apple progress-indicators#Best practices | progress |
| progress-16 | A page-wide wait shows one bar along the top edge of the page content | adopt | Material: "a single progress indicator at the top of a page" | Material progress-indicators/guidelines#Placement | progress |
| progress-17 | A card or panel that loads shows the bar along its top edge, over the loading content, not over finished content | adapt | Material: along the edge of a container that loads, at the edge that animates | Material progress-indicators/guidelines#Placement | card |
| progress-18 | Work in a button is shown by the button's loading state: a 2 px running line along the bottom edge in the label's colour, 35% wide, 1.2 s per pass; no spinner, no track | adapt | Material puts a circular indicator in the button with no track, in the label colour; Apple puts a spinner next to the button. Here the button's running line (`c-btn.loading`) | Apple progress-indicators#macOS; Material progress-indicators/guidelines#Progress indicators in buttons | button |
| progress-19 | In a constrained space (next to a control, inside a field) use the small running line, not a bar with a label | adapt | Apple's macOS advice to use a spinner for small areas; no spinner here, so the 2 px line stands in | Apple progress-indicators#macOS | progress |
| progress-20 | A progress that sits in a toolbar or top bar keeps one fixed place there and one size | adapt | Neither source gives a toolbar rule beyond "a consistent location" | Apple progress-indicators#Best practices | top-bar |
| progress-21 | When more items load into a list, show the progress or placeholder in the space where they will appear, not over existing items | adopt | Rows below the last row | Material progress-indicators/guidelines#Placement; Material loading-indicator/guidelines#Placement | progress |
| progress-22 | Do not add a progress indicator to every button in a list | adopt | One row's action shows its row's state | Material progress-indicators/guidelines#Progress indicators in buttons | progress |
| progress-23 | A bar fills from the leading side to the trailing side | adopt | Fill grows from the left; use the inline-start side so a right-to-left layout mirrors | Apple progress-indicators (intro); Material progress-indicators/guidelines#Responsive layout | progress |
| progress-24 | The bar spans the full width of the element it is in; do not use one in an element narrower than 40 px | adopt | `c-progress` width 100% | Material progress-indicators/guidelines#Large screens | progress |
| progress-25 | The progress is removed when the work ends and replaced by its result as a status label or inline message | adopt | Behaviour section | Apple progress-indicators (transient) | progress |
| progress-26 | Draw the bar with a track of 4 px (`--size-progress`) in `--rule` and a fill in `--text` | adapt | Material 4 dp, `primary` fill on `secondary-container`; here hueless | Material progress-indicators/specs; Material linear token | progress |
| progress-27 | Draw track and fill with square ends and no rounded caps | leave | Dawid's rule: no pills or fully rounded shapes (Material's Dec 2023 update rounds the ends) | Material progress-indicators/overview#Previous updates | progress |
| progress-28 | Use the flat shape only; no wavy active indicator and no variable thickness | adopt | Material's default; the Expressive wave and thickness are not used | Material progress-indicators/specs#Configurations | progress |
| progress-29 | Show the fill from the first moment: at low values the fill is a 4 px square at least, not a dot | adapt | Material shows a dot at 1% so progress is visible; here a square the height of the track | Material progress-indicators/guidelines#Active indicator | progress |
| progress-30 | The track must be identifiable: where the track has less than 3:1 against its surface, mark the end of a determinate bar with a stop mark | adapt | Today `--rule` on `--surface` is 1.45:1 and the page has no stop mark; add a 4 px square at the track end (Material's is a 4 dp circle) | Material progress-indicators/accessibility#Interaction & style | progress |
| progress-31 | The fill reaches at least 3:1 against the surface it is on | adopt | `--text` on `--rule` is 12.7:1 and on `--surface` far higher | Material progress-indicators/accessibility | progress |
| progress-32 | Draw no circular spinner and no circular determinate indicator | leave | Dawid's rule: no pills or fully rounded shapes (a circle is fully rounded); Apple's circular clockwise fill and the spinner, and Material's circular indicator (4 px stroke, 48 px, 24 to 240 dp), are left | Apple progress-indicators#macOS; Material progress-indicators/specs | progress |
| progress-33 | Use a running bar for an unknown duration: a segment 35% of the track wide runs along it, one pass every 1.2 s (`--d-run`), repeating | adapt | Apple's macOS indeterminate bar and Material's grow-and-shrink bar; the system uses a fixed-width segment (`c-run`) | Apple progress-indicators#macOS; Material progress-indicators/guidelines#Active indicator | progress |
| progress-34 | Do not use Material's shape-morphing loading indicator, its container or its pull-to-refresh behaviour | leave | Dawid's rule: no pills or fully rounded shapes (the loading indicator and its container are rounded shapes; sizes 48 dp, container 38 dp, range 24 to 240 dp) | Material loading-indicator/specs; Material loading-indicator/guidelines | progress |
| progress-35 | Offer a refresh as a button, never only a drag or pull | adopt | A "Refresh" button beside the content or in a menu | Material loading-indicator/accessibility#Interaction & style | interaction |
| progress-36 | Pull-to-refresh and a refresh control that appears when dragging a view down | leave | outside the desktop-only scope: touch gesture on phones and tablets | Apple progress-indicators#iOS, iPadOS; Material loading-indicator/guidelines#Behavior | progress |
| progress-37 | Keep updating content automatically so people need not refresh it | adopt | Apple (iOS section) says people expect automatic refreshes; applies to the live pages here | Apple progress-indicators#iOS, iPadOS | progress |
| progress-38 | Do not label a small running line that sits beside a control; a bar that stands alone keeps its label | adapt | Apple: avoid labelling a spinner; the system has no spinner so only the small line is unlabelled | Apple progress-indicators#macOS | progress |
| progress-39 | Let people cancel when cancelling has no bad side effect; use a Cancel button at the progress | adopt | Cancel in the label row, trailing | Apple progress-indicators#Best practices | progress |
| progress-40 | When stopping loses work, offer Pause as well as Cancel, and confirm a cancel that loses progress with a dialog that can resume | adopt | Dialog behaviour belongs to the popover-dialog page | Apple progress-indicators#Best practices | popover-dialog |
| progress-41 | Let people do other things while work runs, and let them leave the page when the wait is long | adopt | Work continues in the background; the progress stays where it started and on return | Apple loading#Best practices; Material progress-indicators/guidelines#Usage | progress |
| progress-42 | Show something at once while content loads: a placeholder in the place of each block, replaced as the content arrives | adapt | Placeholder blocks are square, in `--sunken`, with the right size for the content; no shimmer, and nothing moves under reduced motion | Apple loading#Best practices | progress |
| progress-43 | For a wait that cannot be shortened, show what is being done now (the step or count) rather than tips or hints | adapt | Apple gives hints for games; here the current step is the useful content | Apple loading#Best practices | progress |
| progress-44 | Fetch large assets in the background ahead of need so the wait is short or never seen | adopt | Applies to the pages that load big data sets | Apple loading#Best practices | progress |
| progress-45 | Use a capacity gauge for an amount in a range (budget used, disk used): a track with a fill that stops at the value, with labels for the value and both endpoints | adapt | Apple gauge and level indicator; the page adds "Gauge" or reuses `c-progress` with text "36 of 40 dollars" and the endpoints | Apple gauges#Best practices, #macOS | progress |
| progress-46 | Use the continuous style for a large range; the discrete style (separate equal rectangles, filled completely never partly) only for a small count | adopt | Square segments, count equals capacity | Apple gauges#macOS | progress |
| progress-47 | When a capacity passes a level (low, high, past the middle), show it with a status label next to the gauge: icon, word, colour | adapt | Apple changes the fill colour only; here the fill colour change is always paired with a status label | Apple gauges#macOS | status-label |
| progress-48 | The default green fill and a tiered red, yellow and green fill in one bar | leave | Dawid's rule: status always icon plus word plus colour (and he is red-green colour blind) | Apple gauges#macOS | progress |
| progress-49 | Fill a gauge path with a colour gradient to say what it means | leave | Dawid's rule: status always icon plus word plus colour; endpoints are labelled in words instead | Apple gauges#Best practices | progress |
| progress-50 | A circular gauge (standard or accessory) | leave | Dawid's rule: no pills or fully rounded shapes | Apple gauges#Anatomy | progress |
| progress-51 | Do not draw a gauge track as translucent; the track is solid `--rule` | adapt | Apple's continuous capacity track is translucent | Apple gauges#macOS | progress |
| progress-52 | The relevance style (a shaded bar in search results) is not used; the rating style belongs to a rating component | adapt | Apple: "rarely used"; ratings are another Apple page | Apple gauges#macOS | progress |
| progress-53 | A determinate bar is `role="progressbar"` with `aria-valuemin`, `aria-valuemax`, `aria-valuenow` and `aria-valuetext` set to the words on screen | adopt | Page Accessibility first item | Material progress-indicators/accessibility#Labeling elements | progress |
| progress-54 | The accessible name says the process and the affected content ("Indexing sessions", "Loading the session list") through `aria-labelledby` or `aria-label` | adopt | The `b` label has an id used by `aria-labelledby` | Material progress-indicators/accessibility#Labeling elements; Material loading-indicator/accessibility | progress |
| progress-55 | A running bar leaves out `aria-valuenow` so screen readers announce no amount | adopt | Page Accessibility second item | Apple progress-indicators (indeterminate has no estimate) | progress |
| progress-56 | While a region loads, mark it `aria-busy="true"` and clear it when the content is in | adopt | Not in either source; WAI-ARIA, as the brief asks. The button already does this | (neither source) | accessibility |
| progress-57 | The result that replaces the bar is announced in a live region (`status`, polite) | adopt | Page Accessibility third item | Apple progress-indicators (transient); Material snackbar/accessibility (polite) | accessibility |
| progress-58 | Do not announce each percentage change; announce start, notable steps and the end | adapt | Neither source gives a rule; avoid a screen reader reading every update | Apple feedback (accessible feedback) | accessibility |
| progress-59 | A gauge is `role="meter"` with `aria-valuemin`, `aria-valuemax`, `aria-valuenow` and text for the value and both endpoints | adapt | Apple: "VoiceOver reads the visible labels"; role meter is WAI-ARIA (not in either source) | Apple gauges#Best practices | accessibility |
| progress-60 | Under reduced motion the running segment stops, and what is left must not read as a value: no partial-width block mid-track | adapt | Today `c-progress.indet` under `prefers-reduced-motion` shows a 35% block offset along the track, which reads as about a third done; show the label plus a full-width track with a neutral pattern instead (page decides) | Apple accessibility#Vision (Reduce Motion) | motion |
| progress-61 | A fill moves to a new value in 180 ms (`--d-small`, `--ease-out`); with reduced motion it jumps | adopt | Spec row "Fill change" | Apple accessibility#Vision (Reduce Motion) | motion |
| progress-62 | Avoid fast or blinking motion: one running pass takes 1.2 s | adopt | `--d-run` 1200 ms | Apple accessibility#Vision (fast-moving and blinking animations) | motion |
| progress-63 | Do not use a timer to hide the progress; it goes when the work ends | adopt | Not a time-boxed element | Apple accessibility#Cognitive | progress |
| progress-64 | Label text is `--type-label` 500 (13 px); the value is `--text-muted`, 13 px, tabular figures, at the end of the label row | adopt | Page Specs | System `c-prog-head` | typography |
| progress-65 | Do not use Material's colour roles (`primary`, `secondary-container`, the four-colour set); the bar is hueless | adapt | The fill is `--text` and the track `--rule`; the accent magenta is not used for progress | Material linear and circular tokens | colour |
