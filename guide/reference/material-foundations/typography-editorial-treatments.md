---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Typography: Editorial treatments
source: https://m3.material.io/styles/typography/editorial-treatments
section: Styles
read: in full
applies_to_desktop: partly
guide_pages: [typography, text-styles, dashboard, reading-page]
---

# Typography: Editorial treatments

> Use typography to make content readable and beautiful

## Page structure

Editorial treatments tab of the five-tab Typography page. "On this page": Editorial treatments; Examples of editorial treatments; Editorial treatment best practices; Use variable axes to make editorial treatments. Examples has three subsections (Celebrating content, Voice of the user, Bespoke functionality), each a paragraph and a captioned phone-screen figure. Best practices is a bullet list plus a "check Do" / "exclamation Caution" pair. Variable axes has four subsections (Weight, Grade, Width, Optical size), each a definition, a specimen figure, and captioned pairs: "exclamation Caution" for weight; captions only for grade; "check Do" / "close Don't" for width and optical size. No tables, no token widgets.

## Rules, guidance and values

### Editorial treatments

- Standalone showcase moments driven by type: dynamic, attention-grabbing custom sizes, larger display type or a blockier look. They should depart from purely functional layouts or basic flow steps.
- In the expressive system they combine with motion, shape or colour for product-wide hero moments. Caption: type can freely dominate the screen (calculator, lock screen, temperature).

### Examples

Three uses: celebrate content, highlight the voice of the user, draw attention to bespoke functionality.
- Celebrating content: take over the screen to mark a user action, memory or preference. Match the text to the product's tone or a strong emotion: narrow and thin for serenity, bolder and italic for liveliness. Figure: "Mesa Verde National Park" photo album cover in Roboto Flex.
- Voice of the user: let people personalise type appearance or adjust text from their input; use customisation selectively to frame a mood. Figure: a chat reply in very large letters (Roboto Flex, PT Serif Caption).
- Bespoke functionality: express unique functionality. Figure: a bedroom light slider where width and weight grow with brightness.

### Best practices

Guard rails against inconsistency, illegibility and distraction:
- Keep similar editorial moments consistent, creating tokens for each where needed.
- Match the emotional tone of text to the task.
- Don't mix multiple or clashing styles in one layout.
- Don't mimic personalisation theming.
- check Do: create tokens for editorial treatments to apply them consistently (two consistent instances).
- exclamation Caution: take care mixing different treatments in one layout (a name with first and last names in different treatments); keep them consistent.

### Use variable axes

Adjust weight, grade, width and optical size to match the font to the feeling. Baseline and emphasized styles can still be used. Editorial treatments shouldn't be used in labels or just to give information.

- **Weight**: overall stroke thickness; regular and bold most common, from very light to very heavy; a variable face gives a continuous range. Caution: very light weight for body text; low-resolution displays struggle with thin type at small sizes; use lighter weights at larger sizes such as display. Caution: excessive weight at small sizes makes text harder to read (bold nav bar labels).
- **Grade**: secondary modifier of optical weight, independent of weight; more granular and does not change letter widths or line breaks. Roboto Flex grade ranges positive 150 and negative 200 (as given). Switching between dark and light mode, the same text may look heavier; consider a negative grade to counteract. Grade can change emphasis without reflowing text (selected filter chips "Elevator", "Cats OK" with heavier grade).
- **Width**: horizontal space taken by characters; narrow fits more characters per line, wide offers personality. Roboto Flex width 25 to 150. Do: a narrower width fits more characters at small sizes, such as a label. Don't: avoid wide styles in limited space, such as a top app bar.
- **Optical size**: versions optimised for different sizes; small designs favour readability, large designs show detail and offer more weights and widths. Literata ranges 7 pt to 72 pt. Do: use an optical size that matches the type size. Don't: use large optical sizes at small sizes; use a smaller optical size if available.

## Where Apple's guidance differs

- Apple keeps typefaces to a minimum (apple-foundations/typography.md#typography-06) and avoids light weights (#typography-04, nothing below 400 in this system). Follow Apple: editorial moments use the system's three faces and weights 400 and up.
- Grade for dark mode has no Apple counterpart; it falls under dark theme anyway.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| typography-editorial-treatments-01 | Use editorial type treatments only for standalone showcase moments, not functional layouts. | adapt | The only showcase type is the figure role (Big Shoulders Display) on dashboard metrics and reading-page heroes; tool pages have none. | text-styles, dashboard, reading-page |
| typography-editorial-treatments-02 | Combine editorial type with motion, shape or colour for hero moments. | adapt | Hero figures may sit on a cut-corner surface with the accent; no decorative motion on type. | reading-page |
| typography-editorial-treatments-03 | Match type treatment to the tone of the content or emotion. | adopt | | typography |
| typography-editorial-treatments-04 | Let people personalise type to express their voice. | adapt | The user's voice shows in their own content (names, notes) set in the system's text styles; no user-chosen faces or sizes. | typography |
| typography-editorial-treatments-05 | Use type to express bespoke functionality (axes responding to a control). | adapt | Not used in interface controls; a figure may change value, not shape. | typography |
| typography-editorial-treatments-06 | Make similar editorial moments consistent, with tokens for each. | adopt | `--type-figure` and `--type-figure-sm` are the editorial tokens. | text-styles |
| typography-editorial-treatments-07 | Match the emotional tone of text to the task. | adopt | | writing, typography |
| typography-editorial-treatments-08 | Don't mix multiple or clashing editorial styles in one layout. | adopt | One figure style per view. | typography, dashboard |
| typography-editorial-treatments-09 | Don't mimic personalisation theming. | adopt | | typography |
| typography-editorial-treatments-10 | Don't use editorial treatments in labels or just to convey information. | adopt | | text-styles |
| typography-editorial-treatments-11 | Use weight to match feeling; avoid very light weights for body text. | adapt | Apple differs (apple-foundations/typography.md#typography-04): follow Apple: no weight below 400 anywhere. | typography |
| typography-editorial-treatments-12 | Avoid excessive weight at small sizes. | adopt | Nothing heavier than 600 below 14 px. | typography |
| typography-editorial-treatments-13 | Use grade to change emphasis without reflowing text. | adapt | Archivo has no grade axis; emphasis that must not reflow uses colour or underline, or reserves width for the bold state. | typography, interaction |
| typography-editorial-treatments-14 | Use negative grade in dark mode to counter apparent heaviness. | adapt | The only light-on-dark text is on the inverse surface (tooltip, toast). Archivo has no grade axis, so text there keeps its weight; the text-styles page checks that it reads no heavier than on light and drops one weight step if it does. | text-styles, surface |
| typography-editorial-treatments-15 | Narrow widths fit more characters at small sizes, such as labels. | adapt | Text, labels included, stays at Archivo width 100; width 112 is for headings only. | typography |
| typography-editorial-treatments-16 | Avoid wide styles where space is limited, such as a top app bar. | adapt | The top bar title uses the label or body role at width 100, not a width 112 heading. | top-bar, typography |
| typography-editorial-treatments-17 | Use an optical size that matches the type size; never a large optical size at small sizes. | adapt | Archivo and Big Shoulders Display have no optical-size axis; Big Shoulders Display never below 28 px (`--type-figure-sm`). | typography |
