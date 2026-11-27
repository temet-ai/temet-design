---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: "Easing and duration: Applying easing and duration"
source: https://m3.material.io/styles/motion/easing-and-duration/applying-easing-and-duration
also_served_at: [https://m3.material.io/styles/motion/easing-and-duration]
section: Styles
read: in full
applies_to_desktop: yes
guide_pages: [motion, popover-dialog, panel, menu, interaction]
---

# Easing and duration: Applying easing and duration

> Easing and duration create responsive and expressive motion

## Page structure

Two tabs: Applying easing and duration (this note) and Tokens & specs. Opens with a starred note box. "On this page": Suggested easing and duration pairs; Easing (Choosing an easing set; Choosing an easing type, with four sub-headings); Duration (Choosing a duration: Transition size; Enter vs. exit). One table, thirteen captioned videos (some with numbered captions comparing two clips), one do / don't pair captioned "check Do" / "close Don't". No token widget.

## Rules, guidance and values

### Note

- Since the expressive update, components use the spring-based physics system and products should migrate to it. Easing and duration is still used for transitions and by teams not yet on GM3 Expressive, but it is no longer maintained.

### Suggested easing and duration pairs

Sensible defaults for most transitions:

| Easing | Duration | Transition type |
|---|---|---|
| Emphasized | 500ms | Begin and end on screen |
| Emphasized decelerate | 400ms | Enter the screen |
| Emphasized accelerate | 200ms | Exit the screen |
| Standard | 300ms | Begin and end on screen |
| Standard decelerate | 250ms | Enter the screen |
| Standard accelerate | 200ms | Exit the screen |

### Easing

- Real objects don't start or stop instantly; transitions without easing look stiff and mechanical. Video: with easing vs without.
- M3 easing is more expressive than M2: snappy take-offs, very soft landings. Durations are slightly longer than M2 so transitions come to a gentle rest. Video: M2 vs M3.

#### Choosing an easing set

- **Emphasized** set: recommended for most transitions, to capture M3 style. Video: a full-screen transition.
- **Standard** set: for small, utility-focused transitions that must be quick; also the fallback where Emphasized isn't supported, such as iOS and Web. Video: a text field transition on Web; the simple style fits the component's utility.

#### Choosing an easing type (by how the transition moves relative to the screen)

- Begin and end on screen: **Emphasized**; speeds up quickly then comes to a gentle rest, emphasising the end. Video.
- Enter the screen: **Emphasized decelerate**; starts at peak velocity, comes to a gentle rest.
- Exit the screen permanently: **Emphasized accelerate**; starts at rest, ends at peak velocity, implying the component can't be retrieved. Video: a bottom sheet enters with emphasized decelerate and exits permanently with emphasized accelerate.
- Exit the screen temporarily: **Emphasized**; ends at rest just off screen, implying it can be retrieved. Video: a drawer enters and exits temporarily with Emphasized.

### Duration

- Not jarringly fast, not so slow people feel they're waiting; duration plus easing give smooth, responsive transitions.
- Do: a well-tuned duration is quick and easy to follow. Don't: avoid durations so short they become jarring.

#### Choosing a duration

- Transition size: small areas get short durations, large areas long ones; scaling duration with area gives a consistent sense of speed. Videos: small area 200ms; large area 500ms.
- Enter vs exit: exiting, dismissing or collapsing uses shorter durations (it needs less attention than the next task). Entering or persistent elements use longer durations to focus attention on what's new. Two videos: enter 500ms, exit 200ms.

## Where Apple's guidance differs

Apple asks that motion be brief and that frequent interactions get little or no motion (apple-foundations/motion.md#motion-05, #motion-06). Material's emphasized pairs (500ms on screen, 400ms enter) are long for a desktop tool used all day. Follow Apple: use the Standard pairs as the default and keep durations at the short end. On easing at start and end Apple agrees (motion.md#motion-16).

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| motion-easing-and-duration-applying-easing-and-duration-01 | Pair easing with duration by transition type. | adopt | The motion page gives each token pair a named use (state, small, panel, stage). | motion |
| motion-easing-and-duration-applying-easing-and-duration-02 | Emphasized 500ms for begin-and-end-on-screen transitions. | adapt | Apple differs (apple-foundations/motion.md#motion-05): follow Apple: Standard 300ms (`--ease-state`, about `--d-stage`) instead. | motion |
| motion-easing-and-duration-applying-easing-and-duration-03 | Emphasized decelerate 400ms for entering the screen. | adapt | Apple differs (apple-foundations/motion.md#motion-05): follow Apple: Standard decelerate 250ms (`--d-panel`), curve `--ease-out`. | motion, panel |
| motion-easing-and-duration-applying-easing-and-duration-04 | Emphasized accelerate 200ms for exiting the screen. | adapt | Standard accelerate 200ms, curve `--ease-in`. | motion, panel |
| motion-easing-and-duration-applying-easing-and-duration-05 | Standard 300ms, begin and end on screen. | adopt | `--ease-state` is already Material standard `cubic-bezier(.2,0,0,1)`. | motion |
| motion-easing-and-duration-applying-easing-and-duration-06 | Standard decelerate 250ms, enter the screen. | adapt | `--ease-out` set to `cubic-bezier(0,0,0,1)` with `--d-panel` 250ms (now 260ms). | motion |
| motion-easing-and-duration-applying-easing-and-duration-07 | Standard accelerate 200ms, exit the screen. | adapt | `--ease-in` set to `cubic-bezier(.3,0,1,1)`, 200ms. | motion |
| motion-easing-and-duration-applying-easing-and-duration-08 | Always ease; no linear motion for transitions. | adopt | Linear only for continuous progress (apple-foundations/motion.md#motion-16). | motion, progress |
| motion-easing-and-duration-applying-easing-and-duration-09 | Snappy take-off, soft landing. | adopt | The decelerating curves do this. | motion |
| motion-easing-and-duration-applying-easing-and-duration-10 | Use Emphasized easing for most transitions. | adapt | Apple differs (apple-foundations/motion.md#motion-02): follow Apple: Standard is the system default; Emphasized has no CSS form anyway (see tokens-specs). | motion |
| motion-easing-and-duration-applying-easing-and-duration-11 | Use Standard for small, utility-focused, quick transitions and as the web fallback. | adopt | | motion |
| motion-easing-and-duration-applying-easing-and-duration-12 | Choose easing type by how the element moves relative to the screen (on screen, entering, exiting). | adopt | | motion |
| motion-easing-and-duration-applying-easing-and-duration-13 | Entering elements decelerate (start at peak velocity, come to rest). | adopt | Popovers, menus, drawers enter on `--ease-out`. | popover-dialog, menu, panel |
| motion-easing-and-duration-applying-easing-and-duration-14 | Permanently exiting elements accelerate and leave at peak velocity. | adopt | Dismissed messages and closed dialogs leave on `--ease-in`. | popover-dialog, messages |
| motion-easing-and-duration-applying-easing-and-duration-15 | Temporarily exiting elements (retrievable, e.g. a drawer) use the begin-and-end easing and rest just off screen. | adopt | A collapsible side panel closes on `--ease-state`. | panel, app-shell |
| motion-easing-and-duration-applying-easing-and-duration-16 | Durations neither jarringly short nor so long people wait. | adopt | No transition under 100ms except state colour; none above `--d-stage` for interactive transitions. | motion |
| motion-easing-and-duration-applying-easing-and-duration-17 | Don't: durations so short they become jarring. | adopt | | motion |
| motion-easing-and-duration-applying-easing-and-duration-18 | Scale duration with the area the transition covers (small 200ms, large 500ms). | adapt | Size-graded tokens `--d-small` → `--d-panel` → `--d-stage`; largest 350ms per Apple brevity (apple-foundations/motion.md#motion-05). | motion |
| motion-easing-and-duration-applying-easing-and-duration-19 | Exits, dismissals and collapses are shorter than entrances (e.g. 200ms vs 500ms). | adopt | Exit uses one step down the duration scale from its entrance. | motion |
