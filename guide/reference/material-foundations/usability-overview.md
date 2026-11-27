---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: "Usability: Overview"
source: https://m3.material.io/foundations/usability/overview
also_served_at: [https://m3.material.io/foundations/usability]
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [overview, colour, typography, spacing, shape, motion, surface, layout, button, accessibility]
---

# Usability: Overview

> Usability focuses on making products intuitive and easy to understand for everyone

## Page structure

Two tabs: Overview (this note) and Applying M3 Expressive. "On this page": Key takeaways; What is usability?;
Usability design tactics (subsections Color & color contrast, Containment & grouping content, Motion, Shape &
shape morph, Size, Typography); Design based on primary goals; Iterate. One table (Nielsen Norman Group's five
aspects, Aspect / Definition). Six illustrative figures (one with no alt text after the intro, then one per
tactic: colour swatches, four rounded rectangles, five Material shapes, small/medium/large soft burst, letter
weights and widths) and one video (the Aura flower, under Motion). Each tactic subsection is a short paragraph,
sometimes a bulleted list, and a "More on ..." link. No do / don't pairs, no token widgets.

## Rules, guidance and values

### Key takeaways
- Emphasise key actions to create an effective visual hierarchy.
- Use expressive design tactics to improve usability.
- Don't overwhelm the user with too much visual information.
- Test and iterate to validate designs.

Intro: the M3 Expressive tactics are containment, size, shape, colour and typography; they guide people through
an experience and emphasise key actions.

### What is usability?
Nielsen Norman Group's five aspects:

| Aspect | Definition |
|---|---|
| Efficiency | Users complete tasks and goals efficiently |
| Errors | Design reduces the chance of mistakes, and errors that happen are easy to correct |
| Learnability | New users learn the product and complete tasks easily, even the first time |
| Memorability | Returning users remember how to use it |
| Satisfaction | Users are satisfied with the experience |

Usability versus accessibility: accessibility makes products usable by people with disabilities (perceivable,
operable, understandable, robust, supports assistive technology); usability makes them intuitive and easy to
understand for everyone.

### Usability design tactics
Not every tactic is needed at once. A good combination makes a product understood, learnable and memorable;
helps people see quickly what to do next; minimises distraction from the task. Start with a strong visual
hierarchy (colour, size, spacing, placement, containment); then add special emphasis to celebrate success or
progress (illustrations, scale, shapes, shape morph).

- **Color & color contrast**: eye-catching primary and secondary colours create hierarchy and emphasise key
  actions. Prefer contrasting colours (purple and green) over similar ones. Colours always follow basic
  accessibility contrast guidance. Tip: dynamic colour roles produce palettes with proper emphasis and
  accessible contrast. Figure: light purple, dark purple, yellow and dark green on light purple.
- **Containment & grouping content**: group related elements in subtle containers; break content into
  manageable sections with containment, spacing and headings. Figure: four rectangles with round or rounded
  corners.
- **Motion**: emphasises key moments or unique experiences; use it sparingly because it distracts.
- **Shape & shape morph**: Material's shape library has 35 shapes, often used to mask imagery or fill empty
  space. Shape adds emphasis and delight, guides focus, differentiates containers, buttons and animations,
  signals interaction, sets emotional tone. Every shape can morph into any other; components such as buttons
  morph. Shape morph communicates interaction states (selected, tap, swipe, scroll, release, long press) and
  emphasises actions in progress.
- **Size**: size and scale show importance. The most important action or main call to action is the largest
  element. Larger key actions raise efficiency, satisfaction and learnability and cut errors.
- **Typography**: type separates levels of information; important and supplemental content may use different
  fonts. The largest, most legible text can signal a primary action; smaller text signals secondary or
  tertiary actions; group similar content with the same type style.

### Design based on primary goals
Primary goals are the main tasks (starting a process, making decisions) and get the strongest emphasis.
Secondary and tertiary goals add to the experience but aren't required (viewing statuses, settings). Identify
them from product needs and user satisfaction. To lead to the primary goal while keeping others discoverable:
- strong visual hierarchy with size, colour and other tactics;
- one primary task per page, with empty space to focus attention;
- core actions recognisable and easy to reach (large buttons for the most frequent actions);
- a harmonious experience, pleasing and easy to understand;
- don't use too many expressive tactics at once.

### Iterate
Test, iterate and gather feedback early and often from a range of users and contexts to validate choices and
cut errors.

## Where Apple's guidance differs

- Colour: Material suggests contrasting hue pairs (purple and green) for hierarchy. Apple warns against relying
  on colour and against red-green pairings (apple-foundations/accessibility.md#accessibility-11): follow Apple;
  hierarchy here comes from the single accent plus size, weight and placement, never hue alone.
- Motion: Apple adds that frequent interactions get no motion (apple-foundations/motion.md#motion-06); follow
  Apple, which sharpens "use sparingly".

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| usability-overview-01 | Emphasise key actions to create a clear visual hierarchy. | adopt | One primary button per view; others secondary or quiet. | overview, button |
| usability-overview-02 | Don't overwhelm people with too much visual information. | adopt | Density and grouping rules on layout. | layout |
| usability-overview-03 | Test and iterate designs with users to validate them. | adopt | Stated as a working principle on the overview. | overview |
| usability-overview-04 | Judge usability by efficiency, errors, learnability, memorability and satisfaction. | adopt | The five aspects listed on the overview. | overview |
| usability-overview-05 | Treat usability (for everyone) and accessibility (people with disabilities, assistive technology) as separate, both required. | adopt | Overview links to the accessibility page. | overview, accessibility |
| usability-overview-06 | Combine only the tactics a view needs; build hierarchy first, then add special emphasis for success or progress. | adopt | | overview, layout |
| usability-overview-07 | Use eye-catching contrasting colours to emphasise key actions. | adapt | Apple differs (apple-foundations/accessibility.md#accessibility-11): follow Apple: the one magenta accent marks the primary action against hueless greys; never hue pairs or colour alone. | colour, button |
| usability-overview-08 | Colours always meet accessibility contrast guidance. | adopt | Contrast check on every token pair. | colour, accessibility |
| usability-overview-09 | Let colour roles give emphasis and contrast automatically. | adapt | Static role tokens in tokens-components.css, checked for contrast, in place of dynamic colour. | colour |
| usability-overview-10 | Group related elements in subtle containers; split content with containment, spacing and headings. | adopt | Surface and panel containers, `--s*` gaps, headings. | surface, layout, panel |
| usability-overview-11 | Use motion sparingly, only for key moments. | adopt | Also apple-foundations/motion.md#motion-06: no motion on frequent interactions. | motion |
| usability-overview-12 | Use a library of expressive shapes to mask imagery and fill space. | leave | Dawid's rule: cut corners (shapes are cut rectangles, `--cut-s/m/l`; no organic shape library). | shape |
| usability-overview-13 | Use shape to add emphasis, guide focus, tell containers from buttons and signal interaction. | adapt | Cut size does this: `--cut-l` for large containers, `--cut-s` for controls; the cut marks interactive control shapes. | shape |
| usability-overview-14 | Morph shape to show interaction states and actions in progress. | leave | Dawid's rule: cut corners (states shown by state layers, not morphing round shapes). | interaction |
| usability-overview-15 | Make the most important action the largest element. | adopt | Primary action uses the large button size. | button, layout |
| usability-overview-16 | Separate levels of information with type; largest legible text for the primary, smaller for secondary; same style for similar content. | adapt | Archivo text styles by role; Big Shoulders only for figures, not for actions. | typography, text-styles |
| usability-overview-17 | Give primary goals the strongest emphasis; keep secondary and tertiary goals discoverable. | adopt | | layout, overview |
| usability-overview-18 | One primary task per page, with empty space to focus attention. | adopt | Templates hold one primary action. | layout, tool-page |
| usability-overview-19 | Make core actions recognisable and easy to reach; large buttons for frequent actions. | adopt | Within the 28 px minimum target. | button, interaction |
| usability-overview-20 | Keep the experience harmonious and don't stack many expressive tactics at once. | adopt | | overview |
