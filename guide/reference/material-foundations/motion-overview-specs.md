---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: "Motion physics system: Specs"
source: https://m3.material.io/styles/motion/overview/specs
section: Styles
read: in full
applies_to_desktop: yes
guide_pages: [motion]
---

# Motion physics system: Specs

> The motion physics system makes a UI expressive and easy to use

## Page structure

Second tab of the motion physics system page. "On this page": Cross-platform experiences; Tokens and specs; Web: Convert springs to curves; Easing and duration. Two tables (platforms; spring to curve conversion) and one token widget, which the capture shows only as the word `Close`. No figures, no do / don't pairs. Ends with previous (How it works) and next (Easing and duration) links.

## Rules, guidance and values

### Cross-platform experiences

| Platform | Status | How to apply |
|---|---|---|
| Jetpack Compose | Available | Built-in components and spring tokens |
| Android Views (MDC-Android) | Available, not added to components | Built-in spring tokens |
| Web | Compatible | Use springs when possible; otherwise use curves that mimic the springs, for animations without interruptions or gestures |

### Tokens and specs

- **Spring composite** tokens are used by the physics system; each combines two spring tokens (damping and stiffness). The **easing**, **duration** and **path** tokens belong to the legacy system and can be ignored here.
- The token widget was not readable. Values below are from Google's published token file, https://github.com/material-components/material-web/blob/main/tokens/versions/latest/sass/_md-sys-motion.scss (the composites themselves show as "custom_composite not supported", null; their parts are):

| Token | Damping | Stiffness |
|---|---|---|
| md.sys.motion.spring.fast.spatial | 0.9 | 1400 |
| md.sys.motion.spring.default.spatial | 0.9 | 700 |
| md.sys.motion.spring.slow.spatial | 0.9 | 300 |
| md.sys.motion.spring.fast.effects | 1 | 3800 |
| md.sys.motion.spring.default.effects | 1 | 1600 |
| md.sys.motion.spring.slow.effects | 1 | 800 |

- These values match the standard scheme (damping 0.9 overshoots by only about 0.15%); the token file has no separate expressive values, and the expressive curves below overshoot far more, so the expressive scheme uses lower damping not given in the file.

### Web: Convert springs to curves

| Spring | cubic-bezier | Duration |
|---|---|---|
| Expressive fast spatial | 0.42, 1.67, 0.21, 0.90 | 350ms |
| Expressive default spatial | 0.38, 1.21, 0.22, 1.00 | 500ms |
| Expressive slow spatial | 0.39, 1.29, 0.35, 0.98 | 650ms |
| Expressive fast effects | 0.31, 0.94, 0.34, 1.00 | 150ms |
| Expressive default effects | 0.34, 0.80, 0.34, 1.00 | 200ms |
| Expressive slow effects | 0.34, 0.88, 0.34, 1.00 | 300ms |
| Standard fast spatial | 0.27, 1.06, 0.18, 1.00 | 350ms |
| Standard default spatial | 0.27, 1.06, 0.18, 1.00 | 500ms |
| Standard slow spatial | 0.27, 1.06, 0.18, 1.00 | 750ms |
| Standard fast effects | 0.31, 0.94, 0.34, 1.00 | 150ms |
| Standard default effects | 0.34, 0.80, 0.34, 1.00 | 200ms |
| Standard slow effects | 0.34, 0.88, 0.34, 1.00 | 300ms |

- Effects curves are the same in both schemes. Standard spatial is one curve at three durations.
- Alternative, computed for this note (not on the page): a CSS `linear()` sampled from the spring equation (mass 1, the token's damping ratio and stiffness, settled within 0.1%). Each family has one shape; only the duration changes:
  - Spatial (damping 0.9): `linear(0, 0.214, 0.53, 0.761, 0.894, 0.96, 0.988, 0.998, 1.001, 1.001, 1)`; settles in about 224ms (fast), 317ms (default), 484ms (slow).
  - Effects (damping 1): `linear(0, 0.237, 0.552, 0.764, 0.884, 0.945, 0.974, 0.988, 0.995, 0.998, 1)`; about 150ms (fast), 231ms (default), 327ms (slow).
  - The page's published durations are longer (they include the tail as the spring comes to rest); use the page's durations with its curves.

### Easing and duration

- The original easing and duration tokens remain as a fallback and are still used for transitions (see motion-easing-and-duration-*.md).

## Where Apple's guidance differs

Apple gives no curves or durations (apple-foundations/motion.md#motion-05). Apple's call for brief, unobtrusive motion (#motion-02, #motion-06) argues against the expressive overshooting curves; follow Apple and use the standard rows.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| motion-overview-specs-01 | On web, use springs when possible; otherwise curves that mimic them for animations without interruption or gestures. | adapt | CSS transitions with the converted curves; CSS transitions retarget on interruption, so curves serve all state changes. No JS spring library. | motion |
| motion-overview-specs-02 | Spring composites combine damping and stiffness; easing, duration and path tokens are legacy. | adapt | The motion page lists each system token with the spring it stands for (damping, stiffness) and its CSS curve and duration. | motion |
| motion-overview-specs-03 | Spring token values: fast/default/slow spatial damping 0.9, stiffness 1400/700/300; fast/default/slow effects damping 1, stiffness 3800/1600/800. | adapt | Recorded as the source values behind the CSS tokens; CSS uses the curves in -04 to -06. | motion |
| motion-overview-specs-04 | Standard spatial: cubic-bezier(0.27, 1.06, 0.18, 1.00) at 350 / 500 / 750ms. | adapt | Apple differs (apple-foundations/motion.md#motion-05): follow Apple: add `--ease-spatial: cubic-bezier(.27, 1.06, .18, 1)` (6% overshoot, barely visible, acceptable) but at the system's shorter durations `--d-panel` and `--d-stage`; 750ms is too slow for desktop work. Or use the damping-0.9 `linear()` above for no visible overshoot. | motion |
| motion-overview-specs-05 | Standard and expressive effects: fast cubic-bezier(0.31, 0.94, 0.34, 1.00) 150ms; default (0.34, 0.80, 0.34, 1.00) 200ms; slow (0.34, 0.88, 0.34, 1.00) 300ms. | adapt | Add `--ease-effects: cubic-bezier(.34, .8, .34, 1)` for colour and opacity; fast 150ms, default 200ms, slow 300ms map to `--d-state`/`--d-small`/`--d-panel`. | motion |
| motion-overview-specs-06 | Expressive spatial: fast (0.42, 1.67, 0.21, 0.90) 350ms; default (0.38, 1.21, 0.22, 1.00) 500ms; slow (0.39, 1.29, 0.35, 0.98) 650ms. | adapt | Apple differs (apple-foundations/motion.md#motion-02, #motion-05): follow Apple: not used; recorded only. Visible bounce does not suit a work tool. | motion |
| motion-overview-specs-07 | The legacy easing and duration tokens are the fallback and still drive transitions. | adopt | Page transitions and panels follow motion-easing-and-duration-*.md. | motion |
