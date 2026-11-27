# Interface motion: crafted, not gimmicky, and expressed as tokens an agent can follow

## Principles: purpose, frequency, entry vs exit, interruptibility

### Takeaway
Motion earns its place only when it explains something: a change of state, where something came from, or a modal opening or closing. The more often people see it, the shorter it should be, down to none at all. Exits run faster than entries. Every animation must be interruptible and must never block the next action.

### Cited Findings
- Use animation to explain, to show a change of state, or for a modal entering and leaving. Ask how often a user will see it before adding it. Never animate actions started from the keyboard, because people repeat them many times a day — [Emil Kowalski, Great animations](https://emilkowal.ski/ui/great-animations)
- Remove animations and hover effects that users see many times a day. A 180ms select feels more responsive than a 400ms one — [Emil Kowalski, 7 practical animation tips](https://emilkowal.ski/ui/7-practical-animation-tips)
- Use little or no animation for actions done many times a day (command menus, context menus, the macOS app switcher). Removing motion from his bookmarking tool made it feel faster. Mouse and keyboard input can go unanimated; touch calls for more motion because it feels more physical — [Rauno Freiberg, Invisible details of interaction design](https://rauno.me/craft/interaction-design)
- Motion must be interruptible: a gesture made mid-animation should reverse or cancel it. Destructive actions commit only when the gesture ends. Keep the velocity and angle of a released gesture. Animate from the source the user links the content with (origin). Direction should match spatial position — [Rauno Freiberg](https://rauno.me/craft/interaction-design)
- Users should be able to change an animation's state at any time and still get a smooth transition. A CSS transition retargets mid-flight; a keyframe animation does not — [Emil Kowalski, Great animations](https://emilkowal.ski/ui/great-animations)
- Keep frequently triggered motion under 150ms and save longer, expressive motion for rare moments such as onboarding. "Make exit motion faster than entrances so dismissed elements don't block someone's workflow." Don't make users wait on animations. Avoid several animations competing for attention — [Atlassian Design, Motion](https://atlassian.design/foundations/motion)
- Productive motion (faster, subtler) is for task-focused UI such as buttons, dropdowns and tables. Expressive motion is for significant moments used sparingly: opening a page, a primary action, alerts — [IBM Carbon, Motion](https://carbondesignsystem.com/elements/motion/overview/)
- Fluent 2 principles are functional, natural (inertia, weight, velocity), consistent and appealing. Larger elements get more time — [Fluent 2, Motion](https://fluent2.microsoft.design/motion)
- Popovers should scale from their trigger, not from the centre: `transform-origin: var(--radix-dropdown-menu-content-transform-origin)` (Radix) or `var(--transform-origin)` (Base UI). Never animate from `scale(0)`; start at 0.9 or more (the example uses 0.93). Press feedback: `scale(0.97)` on `:active`. After the first tooltip opens, open neighbouring tooltips instantly, with no delay and no animation — [Emil Kowalski, 7 tips](https://emilkowal.ski/ui/7-practical-animation-tips)

### Inferences
- The frequency rule works as a three-tier policy: dozens of times a day, no motion or 0–100ms; a few times a session, 150–250ms; rare (onboarding, success, first load), up to 400–500ms and expressive.
- "Crafted" comes from origin-awareness, interruptibility and kept gesture velocity more than from bigger or bouncier motion.

### Gaps
- I did not fetch the Apple HIG motion page itself; the Apple guidance below comes from WWDC23 "Animate with springs".
- No primary text from Val Head or Jhey Tompkins was retrieved.

## Numbers: durations, easing, springs, stagger

### Takeaway
The systems agree on a band of about 100–300ms for most UI, about 50–150ms for hover and press, and 400ms or more only for large or rare moves. Enter uses ease-out or decelerate curves, exit uses accelerate curves, and anything that stays on screen uses standard. Springs are specified as duration plus bounce, with bounce at 0 by default and above 0.4 called excessive for UI.

### Cited Findings
**Material 3** — [material-components-android Motion.md](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md)
- Durations: short1–4 = 50/100/150/200ms; medium1–4 = 250/300/350/400ms; long1–4 = 450/500/550/600ms; extraLong1–4 = 700/800/900/1000ms.
- Easing: standard `cubic-bezier(0.2,0,0,1)`; standardDecelerate `(0,0,0,1)`; standardAccelerate `(0.3,0,1,1)`; emphasized is a two-segment path (`M0,0 C0.05,0 0.133333,0.06 0.166666,0.4 C0.208333,0.82 0.25,1 1,1`); emphasizedDecelerate `(0.05,0.7,0.1,1)`; emphasizedAccelerate `(0.3,0,0.8,0.15)`; linear `(0,0,1,1)`.
- Springs (damping ratio / stiffness): fastSpatial 0.9/1400; defaultSpatial 0.9/700; slowSpatial 0.9/300; fastEffects 1/3800; defaultEffects 1/1600; slowEffects 1/800. "Spatial" (position, size) may overshoot slightly; "effects" (colour, opacity) are critically damped.
- The m3.material.io token page did not render for fetching; the values come from the Android docs.

**IBM Carbon** — [Carbon Motion](https://carbondesignsystem.com/elements/motion/overview/)
- fast-01 70ms (buttons, toggles); fast-02 110ms (fades); moderate-01 150ms (small expansions); moderate-02 240ms (toasts, larger expansions); slow-01 400ms (large expansions, important notifications); slow-02 700ms (background dimming).
- Productive: standard `(0.2,0,0.38,0.9)`, entrance `(0,0,0.38,0.9)`, exit `(0.2,0,1,0.9)`. Expressive: standard `(0.4,0.14,0.3,1)`, entrance `(0,0,0.3,1)`, exit `(0.4,0.14,1,1)`.
- Micro-interactions on user input: ease-out, 90–120ms. Larger distance means longer duration. An element that leaves but stays nearby to be recalled (a side panel) uses standard, not exit.

**Atlassian** — [Atlassian Motion](https://atlassian.design/foundations/motion)
- Interactions 50–150ms; transitions 150–400ms. List hover 50ms, dropdown entrance 150ms, modal entrance 250ms.
- Ease-out bold `(0,0.4,0,1)` for panels entering; ease-in-out bold `(0.4,0,0,1)` for scaling modals and repositioning; ease-in practical `(0.6,0,0.8,0.6)` for exits; ease-out practical `(0.4,1,0.6,1)` for popups and hover fades.

**Fluent 2** — the public motion page names linear, ease-in, ease-out and ease-in-out but gives no token values — [Fluent 2 Motion](https://fluent2.microsoft.design/motion)

**Apple (SwiftUI, UIKit, Core Animation)** — [WWDC23 Animate with springs](https://developer.apple.com/videos/play/wwdc2023/10158/)
- A spring is set by a perceptual `duration` and a `bounce` from -1 to 1. Bounce 0 is the default and "most versatile". About 0.15 is barely bouncy but brisk; about 0.3 is noticeably bouncy; above about 0.4 "may feel too exaggerated for a UI element". Pick the duration first, then the bounce. Add bounce for playful UI or for motion that follows a gesture. Example: `.spring(duration: 0.6, bounce: 0.2)`; the presets are `.snappy` and `.snappy(extraBounce:)`.

**Practitioners**
- Keep UI animations under 300ms. Use ease-out for enter and exit; ease-in feels slower at the same 300ms. The built-in CSS easings are too weak, so use a custom ease-out. Tooltip: 125ms ease-out with a `scale(0.97)` plus opacity start state. Blur of about 2px can smooth a crossfade — [Emil Kowalski, 7 tips](https://emilkowal.ski/ui/7-practical-animation-tips)
- Sonner's toast is slightly slower than usual and uses `ease` for an elegant feel — [Emil Kowalski, Great animations](https://emilkowal.ski/ui/great-animations)
- Motion's default transition is 0.3s (0.8s with keyframes); its spring defaults are bounce 0.25 and stiffness/damping/mass 1/10/1 as documented. A `visualDuration` option sets a perceptual spring time; duration-based springs can be generated as pure CSS — [Motion docs, transitions](https://motion.dev/docs/react-transitions)

### Inferences
- The Material, Carbon and Atlassian enter curves all share the shape "start fast, long decelerating tail" (x1 near 0, y2 = 1). A single custom ease-out such as `cubic-bezier(0.2,0,0,1)` or `(0.05,0.7,0.1,1)` replaces CSS `ease-out`, which is too weak.
- Exit at about 60–75% of the enter duration (Atlassian's rule; Carbon's exit curves accelerate away).

### Gaps
- No primary source fetched gives stagger intervals in ms. Common practice is 20–50ms per item with a cap on total time, but that is unsourced here and is marked as a proposal in the spec.
- I did not find Vercel's or Linear's published motion values (Vercel Geist has no public motion tokens that I found).

## What reads as AI-generated or cheap

### Takeaway
Commentary agrees that a uniform fade-up-on-scroll on every section is a recognisable default of AI-built sites. Bouncy everything, scaling from zero, centre-origin popovers, slow (400ms or more) everyday transitions and animating repeat actions are the craft failures practitioners name. The evidence is opinion, not measured data.

### Cited Findings
- Motion is called "one of the loudest tells in AI-generated frontends", with fade-in-everything as the default — [DEV, 4 UI motion patterns that stop looking AI-generated](https://dev.to/kenimo49/framer-motion-view-transitions-api-4-ui-motion-patterns-that-stop-looking-ai-generated-25gg)
- An "anti-AI slop" list bans fade-up-on-scroll on every element and asks for one or two deliberate motion patterns with calm timing — [ux-skill wiki, Anti AI slop ban list](https://github.com/Laith0003/ux-skill/wiki/Anti-AI-slop-ban-list.md)
- A Hacker News commenter argues the scroll-fade convergence reinforces itself through model training data. This is a theory, not a finding — [hn.nuxt.dev thread](https://hn.nuxt.dev/item/47426932)
- A widely shared prompt for AI tools literally asks for "subtle scroll-triggered fade-up animations" on sections — [SheCodes prompt](https://www.shecodes.io/prompts/scroll-animations)
- AI-generated animations often ignore reduced-motion settings — [SheCodes animations book](https://books.shecodes.io/animations)
- Animating from `scale(0)` makes elements look like they come from nowhere, and centre `transform-origin` on popovers is usually wrong — [Emil Kowalski, 7 tips](https://emilkowal.ski/ui/7-practical-animation-tips)
- Bounce above about 0.4 is too exaggerated for UI — [WWDC23](https://developer.apple.com/videos/play/wwdc2023/10158/)
- Never use flashing, rapid oscillation or large-area sweeps — [Atlassian](https://atlassian.design/foundations/motion)

### Inferences
- An agent ban list follows: no scroll-reveal on static content; no infinite pulses or glows (they compete for the focal point, per Atlassian); no hover scale on cards (hover is seen too often; prefer a colour or shadow change of 50–150ms); no parallax (a large-area sweep); no stagger on lists users revisit.

### Gaps
- No usability study quantifying the "AI tell" effect was found.

## Implementation: CSS, WAAPI, Motion, View Transitions, performance, reduced motion

### Takeaway
Animate only transform and opacity. Use CSS transitions for state changes because they retarget when interrupted. Use WAAPI or CSS for anything that must stay smooth while the main thread is busy, and Motion for springs, layout and gestures. Same-document View Transitions are Baseline (October 2025); cross-document transitions are still partial in Firefox. Write motion inside `prefers-reduced-motion: no-preference` and keep fades as the reduced fallback.

### Cited Findings
- Animate only transform and opacity, which touch only the composite step; padding and margin trigger layout. When the main thread is busy, CSS and WAAPI stay smooth, while Motion's rAF-driven animations can lag — [Emil Kowalski, Great animations](https://emilkowal.ski/ui/great-animations)
- Avoid any property that triggers layout or paint. In the guide's demo, top/left dropped 50% of frames and transform dropped 1%. Use `will-change` sparingly and only for a measured problem: add it from JS just before a change and remove it after — [web.dev, animations guide](https://web.dev/articles/animations-guide)
- Same-document View Transitions are Baseline Newly Available as of 16 October 2025 — [web.dev](https://web.dev/blog/same-document-view-transitions-are-now-baseline-newly-available)
- Cross-document View Transitions: Chromium and Safari support them; caniuse lists Firefox as partial (from 144) — [caniuse](https://caniuse.com/cross-document-view-transitions). Use them as progressive enhancement.
- Reduced motion, "no-motion-first": put the `transition` inside `@media (prefers-reduced-motion: no-preference)`. In JS, invert the `no-preference` match so unsupported browsers default to reduced, and listen for `change`. Avoid the global "transition: none" snippet because it removes motion-free animations and can make JS animations faster. Fades are generally safe; design motion-free alternatives — [Josh W. Comeau](https://www.joshwcomeau.com/react/prefers-reduced-motion/)
- Under reduced motion, swap a bounce for a fade or set the x-offset to 0 and animate opacity only; `useReducedMotion` exists in Motion — [Emil Kowalski](https://emilkowal.ski/ui/great-animations)
- Atlassian treats reduced motion as "off and instant" and requires the UI to work with motion disabled — [Atlassian](https://atlassian.design/foundations/motion)

### Inferences
- Josh Comeau keeps fades and Atlassian goes instant. A spec can allow opacity-only transitions of 150ms or less under reduced motion.

### Gaps
- I did not verify which Firefox version (if any) shipped full cross-document support by November 2026.

## Motion tokens: naming, structure, DTCG

### Takeaway
Systems split motion into primitive duration and easing scales plus semantic tokens that bundle them per use (Atlassian `motion.popup.enter`). DTCG defines `duration`, `cubicBezier` and a composite `transition` type. No DTCG spring type exists.

### Cited Findings
- Naming patterns: Material `motionDurationShort1…ExtraLong4` and `motionEasingStandard/Emphasized{Decelerate,Accelerate}` ([Material](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md)); Carbon `duration-fast-01…slow-02` with `motion(standard|entrance|exit, productive|expressive)` ([Carbon](https://carbondesignsystem.com/elements/motion/overview/)); Atlassian semantic tokens bundling duration, easing and property, preferred over base tokens, still behind the flag `platform-dst-motion-uplift` ([Atlassian](https://atlassian.design/foundations/motion)).
- DTCG: `duration` is `{"value":250,"unit":"ms"}` (ms or s); `cubicBezier` is `[x1,y1,x2,y2]` with x in [0,1]; `transition` is `{duration, delay, timingFunction}`, and each part may be a reference. The stable version is 2025.10; the 8 September 2026 draft is a preview, not a W3C Standard — [DTCG format draft](https://www.designtokens.org/tr/drafts/format/)

### Inferences
- Springs need a custom `$extensions` entry (for example `{duration, bounce}` in Apple's model, which maps to Motion's `visualDuration` and `bounce`).

### Gaps
- I did not confirm field-level differences between 2025.10 and the draft.

### Proposed compact motion spec (drawn from the sources above; the stagger values are a proposal)

```json
{
  "motion": {
    "duration": {
      "instant": { "$type": "duration", "$value": { "value": 0,   "unit": "ms" }, "$description": "keyboard actions, repeat actions, neighbouring tooltips (Kowalski, Rauno)" },
      "press":   { "$type": "duration", "$value": { "value": 100, "unit": "ms" }, "$description": "hover/press, 50–150ms band (Atlassian, Carbon 90–120)" },
      "fast":    { "$type": "duration", "$value": { "value": 150, "unit": "ms" }, "$description": "dropdown, tooltip, menu enter (Atlassian 150, Kowalski 125–180)" },
      "base":    { "$type": "duration", "$value": { "value": 240, "unit": "ms" }, "$description": "modal, toast, panel enter (Carbon moderate-02, Atlassian 250)" },
      "slow":    { "$type": "duration", "$value": { "value": 400, "unit": "ms" }, "$description": "large or rare: page change, onboarding (Carbon slow-01, M3 medium4)" },
      "exitRatio": { "$value": 0.7, "$description": "exit = enter x 0.7 (Atlassian: exits faster)" }
    },
    "easing": {
      "standard": { "$type": "cubicBezier", "$value": [0.2, 0, 0, 1],    "$description": "on-screen moves and resizes (M3 standard)" },
      "enter":    { "$type": "cubicBezier", "$value": [0.05, 0.7, 0.1, 1], "$description": "strong ease-out for entering (M3 emphasizedDecelerate)" },
      "exit":     { "$type": "cubicBezier", "$value": [0.3, 0, 0.8, 0.15], "$description": "accelerate away (M3 emphasizedAccelerate)" },
      "linear":   { "$type": "cubicBezier", "$value": [0, 0, 1, 1],      "$description": "progress, opacity-only loops" }
    },
    "spring": {
      "$extensions": { "model": "apple/motion: perceptual duration + bounce" },
      "default": { "duration": 0.35, "bounce": 0 },
      "gesture": { "duration": 0.45, "bounce": 0.15, "$description": "after a drag/swipe: keep release velocity (Rauno, WWDC23)" },
      "maxBounce": 0.3
    },
    "stagger": { "step": "30ms (proposal, unsourced)", "maxTotal": "150ms", "use": "first appearance only, never on revisited lists" },
    "transform": { "pressScale": 0.97, "enterScaleFrom": 0.95, "neverFrom": 0, "origin": "trigger", "blurAssist": "2px" },
    "properties": ["transform", "opacity"],
    "reducedMotion": "write motion inside prefers-reduced-motion: no-preference; when reduced, opacity-only <=150ms or instant",
    "rules": [
      "Animate only to explain state, origin or a modal; never decoration",
      "Seen dozens of times a day, or started from the keyboard: instant",
      "Enter uses enter, exit uses exit at 0.7x, on-screen uses standard",
      "Use CSS transitions (they retarget) or springs; every animation is interruptible and never blocks input",
      "Banned: scroll-reveal on static sections, infinite pulse or glow, hover scale on cards, parallax, scale(0), centre-origin popovers, bounce > 0.3, UI durations > 400ms"
    ]
  }
}
```

### Beyond the web (brief)
- Native Apple apps: springs by default with bounce 0 — [WWDC23](https://developer.apple.com/videos/play/wwdc2023/10158/). Android: the M3 spring tokens above — [Material](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md).
- Terminal UIs: no sourced guidance was found. By inference, the frequency rule argues for almost no motion beyond spinners and progress.
