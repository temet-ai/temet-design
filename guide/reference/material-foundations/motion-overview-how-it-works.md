---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: "Motion physics system: How it works"
source: https://m3.material.io/styles/motion/overview/how-it-works
also_served_at: [https://m3.material.io/styles/motion/overview]
section: Styles
read: in full
applies_to_desktop: partly
guide_pages: [motion, interaction, switch, button, accessibility]
---

# Motion physics system: How it works

> The motion physics system makes a UI expressive and easy to use

## Page structure

Two tabs: How it works (this note) and Specs. One hero figure with no alt text, then "On this page": A motion system designed for expression; Availability & resources; The basics: Motion schemes; How it works: Springs; Spring tokens (subsections Style, Speed); Application (Components); Advanced customizations (Level 1, Level 2, Level 3). Fifteen captioned videos, one diagram (token structure chart), two tables (availability; speed examples). No do / don't pairs. No token widget on this tab. Ends with previous (Icons: Overview) and next (Specs) links.

## Rules, guidance and values

### A motion system designed for expression

- Dated May 2025. Material introduced the motion physics system with M3 Expressive: physics-based, meant to make interactions and transitions feel alive, fluid and natural, and easier to implement and customise.
- It replaces the earlier easing-and-duration system (see motion-easing-and-duration-*.md).

### Availability & resources

| Type | Status |
|---|---|
| Android Views (MDC-Android) | Available; not yet added to components |
| Flutter | Unavailable |
| Jetpack Compose (MotionScheme) | Available |
| Web | Compatible with Compose springs; see Specs for conversion |

### The basics: Motion schemes

- Two preset schemes: **expressive** and **standard**. The scheme defines how the product feels. Most motion in a product uses one scheme; advanced customisation can swap the scheme to emphasise key moments.
- Expressive is Material's opinionated scheme, for most situations, especially hero moments and key interactions. Video: it overshoots the final values to add bounce.
- Standard feels more functional with minimal bounce, for utilitarian products. Video: it eases into the final values.
- Custom schemes can be made beyond these two, still themed; schemes can be switched as needed.

### How it works: Springs

- Schemes use springs. A spring has three attributes that control all motion:
  - **Stiffness**: hardness of the spring; higher resolves faster.
  - **Damping**: how fast the bounce wears out; higher stops it faster; damping 1 removes bounce completely.
  - **Initial velocity**: starting speed; with stiffness and damping it sets the total duration.
- Springs are versatile: one spring serves transitions, button effects and gestures, keeping motion consistent.
- Springs feel natural: predictable like real objects; they handle gestures, interruptions and retargeting seamlessly.
- Video caption: all component motion is driven by two tokens, expressive fast spatial and expressive fast effects.

### Spring tokens

- On Compose and MDC-Android the springs are spring tokens; Specs explains converting them for Web.
- Tokens exist for **spatial** movement and **effects**, each in three speeds: **default**, **fast**, **slow**.
- Example: call the "expressive" scheme at product level, then use `md.sys.motion.spring.fast.spatial`. The scheme is not part of the token name; it applies to all tokens, so swapping schemes needs no token changes.
- Diagram: each scheme (expressive, standard) has three speeds (fast, default, slow), each with a spatial and an effects token.

#### Style

- **Spatial** tokens: anything that moves on screen: x and y position, rotation, size, rounded corners. This spring overshoots and bounces into place. Videos: position, rotation.
- **Effects** tokens: colour and opacity, where there must be no overshoot. Videos: opacity, colour.

#### Speed

- Most motion uses default; smaller elements may use fast, larger elements slow.

| Speed | Spatial example | Effects example |
|---|---|---|
| Default | Animations that partly cover the screen: bottom sheet, expanded navigation rail | Opacity of the content in a navigation rail |
| Fast | Small components: switches, buttons | Colour change of the switch handle |
| Slow | Full-screen animations | Full-screen content refresh |

- Videos: spatial motion and effects motion in fast, default and slow.
- Tokens are relative per device: spatial fast is always faster than default or slow, but exact values differ for wearable, phone and tablet so speed feels right for the device.

### Application: Components

- On Compose, 21 Material components use the physics system by default; MDC-Android support coming. Custom components use spring tokens. Video: components feel more expressive.

### Advanced customizations

- Level 1: use a default scheme; expressive and standard should cover all needs (Compose components default to them). Videos: switch in expressive, switch in standard.
- Level 2: create a custom scheme (Compose: a custom MotionScheme object returning a different AnimationSpec per property). Videos: FAB menu with an extra stiff scheme; FAB menu with very low stiffness.
- Level 3: swap the scheme per element (Compose: override the CompositionLocal for a composable, screen or element), e.g. expressive for most of the product, standard on some elements.

## Where Apple's guidance differs

- Apple asks for purposeful, brief motion and no added motion on frequent interactions (apple-foundations/motion.md#motion-02, #motion-05, #motion-06); Material recommends the bouncy expressive scheme for most situations. Follow Apple: use the standard (non-overshooting) scheme. Material's own Applying transitions page also says common transitions should not use bouncy springs.
- Apple says motion adjusts to input method, subdued for pointer input (motion.md#motion-01). Material has no equivalent; follow Apple.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| motion-overview-how-it-works-01 | Use one motion scheme for most motion in the product. | adopt | One set of motion tokens in `:root`; components never define their own curves. | motion |
| motion-overview-how-it-works-02 | Use the expressive (overshooting) scheme for most situations and hero moments. | adapt | Apple differs (apple-foundations/motion.md#motion-02, #motion-05): follow Apple: the system uses Material's standard scheme everywhere; no overshoot. | motion |
| motion-overview-how-it-works-03 | Use the standard scheme, with minimal bounce, for utilitarian products. | adopt | The guide is a desktop work tool: standard is its only scheme. | motion |
| motion-overview-how-it-works-04 | Schemes can be swapped or customised without changing assigned tokens. | adapt | Components reference role tokens (`--d-*`, `--ease-*`) only; a scheme change edits values in `:root`, never component CSS. | motion |
| motion-overview-how-it-works-05 | Describe motion by stiffness, damping and initial velocity; damping 1 means no bounce. | adapt | CSS has no springs: each spring token is written as a duration plus a `cubic-bezier()` or `linear()` curve (see motion-overview-specs.md); the guide's motion page states the spring each token stands for. | motion |
| motion-overview-how-it-works-06 | Reuse one spring across transitions, button effects and gestures for consistency. | adopt | | motion, interaction |
| motion-overview-how-it-works-07 | Motion must handle interruption and retargeting smoothly. | adapt | Use CSS transitions (which retarget from the current value) rather than keyframe animations for state changes; controls accept input mid-animation (apple-foundations/motion.md#motion-07). | motion, interaction |
| motion-overview-how-it-works-08 | Two token types: spatial (position, rotation, size, corner shape) and effects (colour, opacity). | adopt | Name them `--ease-spatial` / `--ease-effects` with matching durations; corner-shape animation does not arise (cuts are fixed). | motion |
| motion-overview-how-it-works-09 | Spatial springs overshoot and bounce into place. | adapt | Apple differs (apple-foundations/motion.md#motion-05): follow Apple: spatial motion settles without visible overshoot (standard spatial, damping 0.9, overshoot about 0.15%). | motion |
| motion-overview-how-it-works-10 | Effects (colour, opacity) never overshoot. | adopt | `--ease-state` / effects curve has no y value above 1. | motion |
| motion-overview-how-it-works-11 | Three speeds per type: default for most, fast for small elements, slow for large ones. | adapt | Map to the system's size-graded durations: `--d-state`/`--d-small` = fast, `--d-panel` = default, `--d-stage` = slow. | motion |
| motion-overview-how-it-works-12 | Fast: small components such as switches and buttons; colour change of a switch handle. | adopt | `.c-switch`, `.c-btn` use the fast tokens. | switch, button |
| motion-overview-how-it-works-13 | Default: animations that partly cover the screen (sheets, expanding rails); opacity of content in a rail. | adapt | Panels, drawers and popovers use `--d-panel`. | panel, popover-dialog |
| motion-overview-how-it-works-14 | Slow: full-screen animations and full-screen content refresh. | adapt | `--d-stage` for whole-content-area changes only. | motion, app-shell |
| motion-overview-how-it-works-15 | Token values differ per device class so speed feels right for the device. | leave | outside the desktop-only scope: wearable, phone and tablet values; the system has one desktop set. | - |
| motion-overview-how-it-works-16 | Custom components get motion through the same tokens. | adopt | | motion |
| motion-overview-how-it-works-17 | Level 1: the preset schemes should cover all motion needs. | adopt | No per-component custom curves. | motion |
| motion-overview-how-it-works-18 | Level 2 and 3: custom schemes and per-element scheme swaps (Compose MotionScheme, CompositionLocal). | adapt | Compose API steps have a CSS equivalent: a scoped override of the motion custom properties on a container; the system uses none by default. | motion |
