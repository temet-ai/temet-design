---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: "Usability: Applying M3 Expressive"
source: https://m3.material.io/foundations/usability/applying-m-3-expressive
also_served_at: [https://m3.material.io/foundations/usability/applying-m3-expressive]
section: Foundations
read: in full
applies_to_desktop: partly
guide_pages: [overview, colour, typography, spacing, shape, motion, layout, button, card, dashboard]
---

# Usability: Applying M3 Expressive

> Usability focuses on making products intuitive and easy to understand for everyone

## Page structure

Second tab of Usability. "On this page": Aura (an example app); Example 1: Start a breathing session; Example 2:
Breathing session (inhale & exhale); Example 3: Breathing report; Example 4: Check progress; Testing &
iteration improves the experience; Best practices for applying usability design tactics. Each example has a
paragraph, a list of "Expressive components used", an annotated phone screenshot (numbered callouts 1-3) or a
video, then a "Usability design tactics" block of labelled one-liners (Color & contrast, Hierarchy, Placement,
Shape, Size, Spacing, Typography, Motion...). The testing section shows Version 1 and Version 2 screenshots
side by side. Best practices uses Caution / Do pairs (caption is a bulleted list under "exclamation Caution"
or "check Do"), three image pairs and one video pair. No tables, no tokens.

## Rules, guidance and values

### Aura
Conceptual breathing app (phone, used with a smart watch for heart rate) with four goals: start a session;
experience and complete it; view results; check progress. Based on Google eye tracking and focus group
research: participants found key UI elements up to four times faster in M3 Expressive designs. Shown: scale,
colour and containment lead to starting; shape, colour and empty space pace breathing; empty space and fewer
actions cut cognitive load; primary tasks balanced with supporting data.

### Example 1: Start a breathing session (primary goal)
Order of emphasis: 1 Start breathing button, 2 session settings (secondary colour, less emphasised), 3 daily
message (least emphasised, but large container and type). Components: extra large button, button groups,
switch, navigation bar. Tactics: dark purple primary button on light purple for high contrast; supporting
items in lighter colours and subtle containers; button low on the screen for thumb reach and last in the
vertical flow; rounded form marks it as touchable; extra large size; generous spacing; larger label text;
daily message at top in a soft blue container with medium text. The eye goes 3 → 2 → 1.

### Example 2: Breathing session (hero moment)
A large flower expands and contracts as the breathing guide; countdown shows seconds left. Pause and stop are
less prominent, at the bottom. Components: large buttons in a button group, shape library ("flower",
"sunny"), emphasised typography. Tactics: vibrant yellow on inhale against soft purple; motion uses Material
spring motion tokens; navigation bar hides during the session; flower shape stands apart from plain buttons;
flower dominates the screen; countdown numbers very large next to inhale / hold / exhale text, kept together.

### Example 3: Breathing report (secondary goal)
Fewer tactics to reduce cognitive load; shapes and decreasing size lead down to the Finish button, which is
less emphasised than Start breathing. Components: medium button, shape library, emphasised typography. Figure:
total breaths, duration, heart rate (BPM), breaths per minute. Tactics: dark text on light flower shapes;
solid dark purple Finish button on light purple; metrics in a loose cluster; Finish centred at bottom; flower
containers for consistency; key numbers (18, 3min) larger in emphasised styles; ample space around each metric.

### Example 4: Check progress (tertiary goal)
Monthly statistics with subtler tactics. Key data dark on light; yellow shapes on the calendar mark completed
sessions. Components: app bar, progress indicator, medium button, navigation bar, shape library, emphasised
typography. Tactics: data in the primary role, darker than everything else; yellow accents on the goal bar and
calendar use secondary roles; metrics (days, breaths, minutes) grouped with equal vertical spacing; flower
shape on highlighted days; custom-scaled numbers large enough to scan without dominating.

### Testing & iteration
Version 1: no containment, similar sizes, inconsistent colours; duration, sound and haptics settings competed.
Version 2: settings grouped consistently as list items above an extra large start button, consistent secondary
colour. Testing finds issues; refinement of hierarchy, containment, shape and colour makes it calmer.

### Best practices
- **Use clear scale and placement**: don't crowd the screen with many large or equally prominent elements.
  Caution: all elements large and competing; hierarchy unclear; settings not grouped. Do: large Start
  breathing button is the focal point; supporting controls clear but less prominent.
- **Reinforce with consistent color roles**: use different colour roles for actions and data. Caution: the
  same roles (primary, primary container) for all actions and data. Do: primary for the button; secondary on
  selected settings and secondary container on dates, contrasting with background and primary.
- **Create calm, balanced layouts**: uniform shapes and sizes, space between shapes and data for comparison,
  elements aligned in a consistent flow. Caution: shapes of different forms and sizes, overlapping. Do: even
  spacing, uniform shapes.
- Motion pair (video): Caution: label text shifts from very condensed (inhale) to expanded (exhale) while
  large arrows animate at the same time as the flower. Do: consistent text spacing so attention stays on the
  one moving shape.

## Where Apple's guidance differs

- Placement for thumb reach (Example 1, 2) is a phone concern; Apple's desktop layout notes put primary
  actions where the reading flow ends, in toolbars and dialog footers; the reach argument does not apply.
- Hue pairs (purple, yellow, blue) to separate roles: Apple warns against colour as the only carrier
  (apple-foundations/accessibility.md#accessibility-11): follow Apple.
- One moving thing at a time agrees with apple-foundations/motion.md#motion-06 and accessibility-31.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| usability-applying-m-3-expressive-01 | Rank each screen's elements by goal (primary, secondary, tertiary) and give emphasis in that order. | adopt | Templates state their primary, secondary and supporting regions. | layout, tool-page, dashboard |
| usability-applying-m-3-expressive-02 | Make the primary action high contrast against its background. | adopt | Accent-filled primary button on grey surface. | button, colour |
| usability-applying-m-3-expressive-03 | Put supporting actions and messages in lighter colours and subtle containers. | adopt | Quiet buttons; inset surface for messages. | button, surface |
| usability-applying-m-3-expressive-04 | Place the primary action low on the screen for thumb reach. | leave | outside the desktop-only scope: one-handed phone reach. | - |
| usability-applying-m-3-expressive-05 | Place the primary action at the end of the reading flow so the eye arrives at it. | adopt | Form and dialog footers end with the primary action. | form, popover-dialog |
| usability-applying-m-3-expressive-06 | Use a rounded form to mark a control as touchable. | leave | Dawid's rule: cut corners (controls take `--cut-s`). | shape |
| usability-applying-m-3-expressive-07 | Give the primary action the largest button size and larger label text. | adopt | Large button size for the one primary action per view. | button |
| usability-applying-m-3-expressive-08 | Separate the primary action from supporting items with generous spacing. | adopt | `--s6` or more between the action group and content. | spacing, layout |
| usability-applying-m-3-expressive-09 | Make a hero moment dominate the screen and keep its controls quieter. | adapt | Rare on desktop tools; applies to a dashboard's headline figure. | dashboard |
| usability-applying-m-3-expressive-10 | Hide navigation during a focused, immersive task. | adapt | Only for full-screen modes (presenting, focus mode); the app shell otherwise stays. | app-shell |
| usability-applying-m-3-expressive-11 | Drive guiding motion with spring motion tokens. | adapt | Duration and easing tokens from the motion page in place of Material spring tokens. | motion |
| usability-applying-m-3-expressive-12 | Make key numbers very large next to their small label, kept together. | adapt | Big Shoulders Display for figures with an Archivo label beside or under. | typography, dashboard |
| usability-applying-m-3-expressive-13 | Use fewer tactics on secondary and tertiary screens to reduce cognitive load. | adopt | | layout |
| usability-applying-m-3-expressive-14 | Use expressive shapes as metric containers. | leave | Dawid's rule: cut corners (metrics sit in cut-corner cards, `--cut-m`). | card |
| usability-applying-m-3-expressive-15 | Shrink size step by step to lead the eye down to the next action. | adopt | | layout, typography |
| usability-applying-m-3-expressive-16 | Put key data in the strongest role, darker than everything else. | adopt | Figures in the darkest grey text token. | colour, dashboard |
| usability-applying-m-3-expressive-17 | Use a secondary accent to highlight progress and completion. | adapt | Accent tint, or the success status (icon plus word), not a second hue. | colour, progress |
| usability-applying-m-3-expressive-18 | Group related metrics with equal spacing so they scan easily. | adopt | Metric rows on one `--s*` step. | dashboard, spacing |
| usability-applying-m-3-expressive-19 | Size figures to scan without dominating the screen. | adopt | | dashboard, typography |
| usability-applying-m-3-expressive-20 | Test with users and refine: group settings, consistent colour, one clear primary action. | adopt | | overview, form |
| usability-applying-m-3-expressive-21 | Don't crowd a screen with many large or equally prominent elements; give one focal point. | adopt | Caution / Do pair candidate for layout. | layout |
| usability-applying-m-3-expressive-22 | Use different colour roles for actions and for data; don't use one role for both. | adapt | Accent for actions only; data in greys; status colour only with icon and word. | colour, chart |
| usability-applying-m-3-expressive-23 | Use uniform shapes and sizes, even spacing, no overlaps, and a consistent aligned flow. | adopt | | layout, card |
| usability-applying-m-3-expressive-24 | Animate one thing at a time; don't change letter width or spacing while another element moves. | adopt | Agrees with apple-foundations/motion.md#motion-06. | motion |
