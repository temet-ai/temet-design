---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: "Easing and duration: Tokens & specs"
source: https://m3.material.io/styles/motion/easing-and-duration/tokens-specs
section: Styles
read: in full
applies_to_desktop: yes
guide_pages: [motion, checkbox-radio, switch, card]
---

# Easing and duration: Tokens & specs

> Easing and duration create responsive and expressive motion

## Page structure

Second tab. Starred note box, then "On this page": Tokens (a token widget, captured only as `Close`); Easing (Emphasized easing set, Standard easing set: each with three captioned videos and a platform table); Duration (Short, Medium, Long, Extra long: each a two-column token table and one captioned video). No do / don't pairs.

## Rules, guidance and values

### Note

Same as Applying: components moved to the spring system; easing and duration still drives transitions, is no longer maintained.

### Tokens

The widget was not readable; the tables on the page and Google's published token file (https://github.com/material-components/material-web/blob/main/tokens/versions/latest/sass/_md-sys-motion.scss) agree. The token file also holds values not on the page:
`easing-legacy: cubic-bezier(0.4, 0, 0.2, 1)`, `easing-legacy-accelerate: cubic-bezier(0.4, 0, 1, 1)`, `easing-legacy-decelerate: cubic-bezier(0, 0, 0.2, 1)`, `easing-linear: cubic-bezier(0, 0, 1, 1)`, and `easing-emphasized: $easing-standard` (on web the emphasized token resolves to standard). `path` is unsupported (null).

### Emphasized easing set

The most common set; captures M3's expressive style. Videos: Emphasized, Emphasized decelerate, Emphasized accelerate.

| Platform | Emphasized | Emphasized decelerate | Emphasized accelerate |
|---|---|---|---|
| Token | md.sys.motion.easing.emphasized | md.sys.motion.easing.emphasized.decelerate | md.sys.motion.easing.emphasized.accelerate |
| Android | pathInterpolator(M 0,0 C 0.05, 0, 0.133333, 0.06, 0.166666, 0.4 C 0.208333, 0.82, 0.25, 1, 1, 1) | PathInterpolator(0.05f, 0.7f, 0.1f, 1f) | PathInterpolator(0.3f, 0f, 0.8f, 0.15f) |
| CSS | N/A (use Standard as fallback) | cubic-bezier(0.05, 0.7, 0.1, 1.0) | cubic-bezier(0.3, 0.0, 0.8, 0.15) |
| Flutter | easeInOutCubicEmphasized | Cubic(0.05, 0.7, 0.1, 1.0) | Cubic(0.3, 0.0, 0.8, 0.15) |
| iOS | N/A (use Standard) | ControlPoints 0.05, 0.7, 0.1, 1.0 | ControlPoints 0.3, 0.0, 0.8, 0.15 |
| After Effects | Material easing panel (download) | | |

(Emphasized is a two-segment path, so one CSS cubic-bezier can't express it; CSS `linear()` could approximate it.)

### Standard easing set

For simple, small or utility-focused transitions. Videos: Standard, Standard decelerate, Standard accelerate.

| Platform | Standard | Standard decelerate | Standard accelerate |
|---|---|---|---|
| Token | md.sys.motion.easing.standard | md.sys.motion.easing.standard.decelerate | md.sys.motion.easing.standard.accelerate |
| Android | PathInterpolator(0.2f, 0f, 0f, 1f) | PathInterpolator(0f, 0f, 0f, 1f) | PathInterpolator(0.3f, 0f, 1f, 1f) |
| CSS | cubic-bezier(0.2, 0.0, 0, 1.0) | cubic-bezier(0, 0, 0, 1) | cubic-bezier(0.3, 0, 1, 1) |
| Flutter | Cubic(0.2, 0.0, 0, 1.0) | Cubic(0, 0, 0, 1) | Cubic(0.3, 0, 1, 1) |
| iOS | ControlPoints 0.2, 0.0, 0.0, 1.0 | 0.0, 0.0, 0.0, 1.0 | 0.3, 0.0, 1.0, 1.0 |
| After Effects | Material easing panel | | |

### Duration

- Short, for small utility transitions: short1 50ms, short2 100ms, short3 150ms, short4 200ms. Video: selection controls use 200ms with Standard easing.
- Medium, for transitions across a medium area: medium1 250ms, medium2 300ms, medium3 350ms, medium4 400ms. Video: a FAB expanding into a sheet, 400ms, Emphasized.
- Long, often with Emphasized, for large expressive transitions: long1 450ms, long2 500ms, long3 550ms, long4 600ms. Video: a card expanding to full screen, 500ms, Emphasized.
- Extra long, rare, above 600ms, usually ambient transitions without user input: extra-long1 700ms, extra-long2 800ms, extra-long3 900ms, extra-long4 1000ms. Video: an ambient carousel auto-advance, 1000ms, Emphasized.
- Token names are `md.sys.motion.duration.<name>` (e.g. `md.sys.motion.duration.extra-long4`).

## Where Apple's guidance differs

Apple gives no values; it asks for brief motion and none on frequent interactions (apple-foundations/motion.md#motion-05, #motion-06), and no sustained looping motion (motion.md#motion-15). So: follow Apple and leave the long and extra-long tiers out of interactive UI, and no auto-advancing ambient motion.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| motion-easing-and-duration-tokens-specs-01 | Implement easing and duration as tokens. | adopt | `--ease-*` and `--d-*` in `:root`. | motion |
| motion-easing-and-duration-tokens-specs-02 | Emphasized easing for most transitions; no CSS form (use Standard as fallback). | adapt | Web has no cubic-bezier form; the token file resolves it to standard. System uses standard. | motion |
| motion-easing-and-duration-tokens-specs-03 | Emphasized decelerate: cubic-bezier(0.05, 0.7, 0.1, 1.0). | adapt | Apple differs (apple-foundations/motion.md#motion-05): follow Apple: the softer, longer-tailed curve suits large expressive moves the system avoids; recorded only. Current `--ease-out: cubic-bezier(.16,1,.3,1)` is non-Material and should become standard decelerate. | motion |
| motion-easing-and-duration-tokens-specs-04 | Emphasized accelerate: cubic-bezier(0.3, 0.0, 0.8, 0.15). | adapt | Recorded only; system exits use standard accelerate. Current `--ease-in: cubic-bezier(.7,0,.84,0)` should become `cubic-bezier(.3,0,1,1)`. | motion |
| motion-easing-and-duration-tokens-specs-05 | Standard: cubic-bezier(0.2, 0.0, 0, 1.0). | adopt | `--ease-state` already this value; make it the default `--ease`. | motion |
| motion-easing-and-duration-tokens-specs-06 | Standard decelerate: cubic-bezier(0, 0, 0, 1). | adopt | `--ease-out`. | motion |
| motion-easing-and-duration-tokens-specs-07 | Standard accelerate: cubic-bezier(0.3, 0, 1, 1). | adopt | `--ease-in`. | motion |
| motion-easing-and-duration-tokens-specs-08 | Linear easing cubic-bezier(0, 0, 1, 1) exists (token file). | adopt | Only for continuous progress and spinners. | motion, progress |
| motion-easing-and-duration-tokens-specs-09 | Legacy curves (0.4,0,0.2,1), (0.4,0,1,1), (0,0,0.2,1) exist for older products. | adapt | Not used; recorded so nobody reintroduces them. | motion |
| motion-easing-and-duration-tokens-specs-10 | Short durations 50/100/150/200ms for small utility transitions. | adapt | `--d-state` 100ms (short2); `--d-small` 200ms (short4, now 180ms). 50ms unused. | motion |
| motion-easing-and-duration-tokens-specs-11 | Selection controls: 200ms with Standard easing. | adapt | Checkbox, radio, switch use `--d-small` with `--ease-state` (switch now uses `--ease-out`, change). | checkbox-radio, switch |
| motion-easing-and-duration-tokens-specs-12 | Medium durations 250/300/350/400ms for medium-area transitions. | adapt | `--d-panel` 250ms (medium1, now 260ms); `--d-stage` 350ms (medium3, now 360ms). 400ms unused. | motion |
| motion-easing-and-duration-tokens-specs-13 | Long durations 450 to 600ms with Emphasized for large expressive transitions (card to full screen 500ms). | adapt | Apple differs (apple-foundations/motion.md#motion-05): follow Apple: none in the system; the largest move uses `--d-stage`. | motion, card |
| motion-easing-and-duration-tokens-specs-14 | Extra long 700 to 1000ms, rare, for ambient transitions without input (carousel auto-advance). | adapt | Apple differs (apple-foundations/motion.md#motion-15): follow Apple: no ambient or auto-advancing motion; `--d-toast` 6000ms is a timer, not an animation. | motion |
