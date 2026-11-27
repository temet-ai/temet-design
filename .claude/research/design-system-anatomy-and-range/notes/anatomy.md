# Design system anatomy: parts, specification, and adherence

Scope note: research done 26 Nov 2026 within a 15-call budget. Facts marked [fetched] were read from the source this round. Facts marked [prior knowledge, unverified this round] are the researcher's background knowledge of the named sites (training cutoff mid-2026). The report writer should treat them as likely but not re-confirmed.

## What parts do mature systems have, and which are near-universal?

### Takeaway
Every mature system has foundations (colour, type, spacing/layout, iconography), components with per-component docs, accessibility guidance and tokens. Patterns, content/voice, data-vis, motion, illustration, sound/haptics and formal governance appear only in the bigger corporate systems. Radix Themes is the exception: it is a component library plus a theme with a handful of settings, with no principles, patterns or voice guidance.

### Cited Findings
- Carbon splits each component page into four tabs, Guidelines, Specifications, Code and Accessibility, so usage, visual spec, implementation and a11y each get a separate page [fetched] — [Carbon Button usage](https://carbondesignsystem.com/components/button/usage/)
- Primer splits a component into a React examples/props page plus separate Guidelines and Accessibility pages [fetched] — [Primer Button](https://primer.style/product/components/button/)
- Radix Themes exposes the whole theme as a few props on one `<Theme>` component: accentColor, grayColor, panelBackground, scaling, radius (appearance for light/dark) [fetched; appearance from prior knowledge] — [Radix Themes overview](https://www.radix-ui.com/themes/docs/theme/overview)
- GOV.UK has three layers: Styles (foundations), Components and Patterns. Patterns are task-level, e.g. "ask users for addresses" or "check answers". It also has a separate content style guide and a community/contribution area [prior knowledge, unverified this round; contribution area fetched] — [GOV.UK Design System](https://design-system.service.gov.uk/community/contribution-criteria/)
- [Prior knowledge, unverified this round] Rough coverage map:
  - Material 3: Foundations (accessibility, layout, interaction states, content design, tokens), Styles (colour, elevation, icons, motion, shape, typography), Components. Dynamic colour and theme builder; M3 Expressive (2025) added emphasis on motion and shape.
  - Carbon: Elements (colour, grid, typography, iconography, pictograms, motion, spacing, themes), Components, Patterns (forms, empty states, loading, notifications, login, dialogs), Data visualisation (Carbon Charts), plus a separate IBM Design Language for brand.
  - Primer: Foundations (colour, typography, layout, icons via Octicons), Components, UI patterns (empty states, loading, forms, saving, navigation, degraded experiences), Content guidance, Accessibility, Brand as a separate site.
  - Atlassian: Foundations (colour, typography, spacing, elevation, iconography, illustrations, logos, grid, tokens), Content (voice and tone, inclusive writing), Components, Patterns, plus "Brand" separate.
  - Polaris: Foundations, Design (colours, typography, icons, illustrations, spacing, motion), Content (voice and tone, grammar, naming, actionable language), Patterns, Components, Tokens, Icons. The older Polaris site has been reworked with web components (2025).
  - Spectrum: Fundamentals (colour, typography, layout, iconography, motion, states, inclusive design), Components, Patterns, Content (voice and grammar), Spectrum 2 (2024-25 refresh).
  - Fluent 2: Design language (colour, elevation, shape, typography, iconography, motion, layout, material), Content design, Accessibility, Components per platform (web, iOS, Android, Windows).

### Inferences
- Near-universal: colour, typography, spacing/layout, iconography, tokens, components, per-component a11y, a changelog/versioning.
- Common but not universal: elevation, shape/radius as its own foundation, motion, content/voice, patterns (empty/loading/error, forms, notifications), light/dark themes.
- Rare: data visualisation (Carbon, plus a Polaris data-vis section), sound/haptics (Material only), density modes (Carbon, Fluent, Atlassian via scaling), page templates (Carbon, Polaris, GOV.UK patterns), illustration/imagery (Atlassian, Polaris, Carbon pictograms).
- The brand layer (feel, signature) usually sits outside the product system: IBM Design Language, GitHub Brand, Atlassian brand. This matters for a solo system, which has to hold both layers in one place.

### Gaps
- Material 3, Atlassian, Polaris, Spectrum and Fluent navigation trees were not fetched this round. The coverage map above needs one check against each site.

## How is each component documented in the best systems?

### Takeaway
The best pages split a component into usage (when to use, when not to, variants), anatomy, sizing/spacing spec, states and behaviour, content rules, accessibility, and code/props, with do/don't examples next to each rule.

### Cited Findings
- Carbon Button guidelines order [fetched]: Live demo; Overview (When to use, When not to use, Variants); Formatting (Anatomy, Sizes, Emphasis, Alignment, Groups); Content (Main elements, Overflow content); Universal behaviours (Focus, States, Interactions, Loading); one section per variant (Primary, Secondary, Tertiary, Ghost, Danger); Modifiers (icon, icon-only); Related; References; Feedback. Separate tabs hold Specifications (measurements), Code and Accessibility. — [Carbon Button](https://carbondesignsystem.com/components/button/usage/)
- Primer Button's code page covers: default, style variants, full-width, sizes, leading/trailing visuals, trailing action, keyboard shortcut, loading, inactive, then a Props table. Guidelines and Accessibility are separate pages. — [Primer Button](https://primer.style/product/components/button/)
- Nathan Curtis's EightShapes article "Component Specifications" could not be fetched (Medium returned 403) — [EightShapes](https://medium.com/eightshapes-llc/component-specifications-1492ca4c94cb)

### Inferences
Example template for one component, merged from Carbon and Primer:
1. Summary (one line) and live example
2. When to use / when not to use (with the component to use instead)
3. Anatomy (numbered diagram: container, label, icon, ...)
4. Variants and emphasis levels
5. Sizes and density, with token references for spacing, radius and type
6. States (default, hover, focus, active, disabled, loading, error, selected)
7. Behaviour (interaction, overflow, truncation, responsive)
8. Content rules (label wording, length, casing)
9. Accessibility (role, keyboard, focus order, labelling, contrast)
10. Do / don't pairs
11. Code: props/API, examples
12. Related components, changelog, status (experimental/stable/deprecated)

For an AI agent the most valuable parts are probably "when not to use", the states list and do/don't. Those rules stop an agent from picking the wrong component or skipping a state.

### Gaps
- Curtis's exact section list was not retrieved.

## What makes a system adopted and kept to?

### Takeaway
The authorities agree: treat the system as a living product with an owner, keep docs and code in sync, publish changes, and set clear rules for adding and retiring parts. Neglect and drift are the main ways systems die. In 2026 the new factor is documentation that machines can read, because AI-generated UI bypasses the system.

### Cited Findings
- Brad Frost: the system must be "an officially sanctioned endeavor" with time, budget and people. Quoting Curtis: "A system isn't a project with an end." A "clear governance plan is essential", covering how patterns are added, changed, deprecated and approved. Once the pattern library stops matching production it is obsolete, so the "holy grail" is a library and production code that update together. Quoting Alex Schleifer: "The biggest existential threat to any system is neglect." Promote the system with changelogs, roadmaps and success stories, and make it approachable for every discipline. — [Atomic Design ch. 5](https://atomicdesign.bradfrost.com/chapter-5/)
- Kholmatova: functional patterns are "repeatable, reusable parts of the interface". Perceptual patterns are descriptive (iconography styles, colour, typography). Together they form a shared language, and shared practices (principles, a pattern library) govern how patterns are created, captured, shared and used. — [Smashing, Design Systems book page](https://www.smashingmagazine.com/design-systems-book/)
- Dan Mall: start and sustain a system through pilots, meaning real product work of about 3–4 weeks that is decoupled from legacy work. Many systems start with "a handful of components they don't want to keep rebuilding". — [Pilots & Scorecards](https://danmall.com/posts/design-systems-pilots-scorecards); [Sweet Spot](https://danmall.com/posts/the-sweet-spot-for-design-system-work); [Design That Scales](https://rosenfeldmedia.com/books/design-that-scales/)
- GOV.UK contribution criteria: Useful (evidence that many teams need it) and Unique (no duplicate) to propose. Usable (tested with users, including disabled users), Consistent (reuses existing styles and components) and Versatile (works across services, browsers and assistive tech) to publish. — [GOV.UK contribution criteria](https://design-system.service.gov.uk/community/contribution-criteria/)
- zeroheight Design Systems Report 2026 (147 respondents, survey closed 14 Jan 2026): 91% have moderate-to-high trust in their system but only 38% say it is widely or fully adopted. 61% of teams are understaffed. 16% of systems are kept by one person. These figures come from secondary coverage, not the PDF. — [DesignRush](https://news.designrush.com/design-system-adoption-sequencing); [zeroheight webinar](https://webinars.zeroheight.com/register/zeroheight-design-systems-report-2026-we-need-more-people)
- zeroheight State of AI in Design Systems 2026 (123 respondents): only 17% rate their docs "very AI-ready". 48% run an MCP server. 59% report UI bypassing the system. 50% say other teams' AI use creates real problems. Recommended order: "Documentation first. MCP second. Quality over adoption." — [zeroheight AI report](https://zeroheight.com/resources/state-of-ai-in-design-systems/)

### Inferences
- For a solo developer whose "teams" are Claude Code sessions, adoption means agent adherence. That has three parts: docs that are written down and machine-readable (a single file the agent loads, plus tokens), a source the code imports so the docs cannot drift, and a check that catches bypass. The 59% bypass figure suggests AI output drifts by default.
- GOV.UK's criteria translate into a lightweight personal rule: add a component only after it is needed in two projects (Useful), when it doesn't duplicate an existing one (Unique), and when it is built from existing tokens (Consistent).

### Gaps
- Jina Anne, the InVision Design Systems Handbook, Knapsack and Supernova were not reached within budget.

## What is the minimum viable design system for one person, and in what order are parts built?

### Takeaway
No source gives a canonical solo MVDS. The sources support starting small from real work: extract a few repeated components, set the foundations they need, and write the rules down. Expand only through actual use (pilots).

### Cited Findings
- Start with "a handful of components" you keep rebuilding; grow through short pilots — [Dan Mall](https://danmall.com/posts/the-sweet-spot-for-design-system-work)
- Starting focused and scaling as needed works better than a big upfront build — [Thoughtworks](https://www.thoughtworks.com/insights/blog/experience-design/why-it-pays-to-start-small-with-design-systems)
- Frost's interface inventory (chapter 4 of Atomic Design) is the usual first step: catalogue what already exists before designing [prior knowledge] — [Atomic Design](https://atomicdesign.bradfrost.com/chapter-5/)
- 16% of real systems are maintained by one person — [zeroheight via webinar page](https://webinars.zeroheight.com/register/zeroheight-design-systems-report-2026-we-need-more-people)

### Inferences
Proposed order for Dawid's media mix (web, dashboards, TUI, desktop, video):
1. Principles and perceptual brief (3–5 principles, plus the signature details described in the next question)
2. Tokens: colour roles with light/dark, type scale, spacing, radius, motion durations. Keep them platform-neutral so one source can feed CSS, Qt/QML, terminal palettes and HyperFrames.
3. A short inventory of existing projects to find repeated parts
4. 8–12 core components with the template above: button, input, select, card/panel, table, tabs/nav, dialog, toast, badge, empty/loading/error state
5. Patterns: forms, data table/dashboard layout, the three states (empty, loading, error), navigation
6. Medium-specific annexes: TUI (cell widths, ANSI mapping), video (title cards, lower thirds, pacing), data-vis
7. Governance-lite: a changelog, version tags, add-only-when-reused-twice, deprecation notes
8. An agent interface: one AGENTS-style file plus tokens (and maybe an MCP or skill), with lint checks

## How are perceptual patterns (feel, tone, signature) specified?

### Takeaway
Kholmatova separates perceptual patterns (aesthetic, emotional) from functional ones and gives them their own chapters ("Perceptual Patterns", "Systemizing Perceptual Patterns"). The text itself was not retrievable this round. Perceptual patterns are usually specified positively: as principles, a description of the feel and a short list of signature details, each with a concrete example.

### Cited Findings
- Perceptual patterns are "more descriptive and less tangible" (iconography style, colour, typography) and are used "to create a certain kind of aesthetic and strengthen an emotional connection with a product" — [Goodreads highlight of Kholmatova](https://www.goodreads.com/notes/36436141-design-systems/1725816-lars/0ab33a31-1746-4b42-b9a3-ea81cb869ade)
- The book has chapters "Perceptual Patterns" (p. 82) and "Systemizing Perceptual Patterns" (p. 212). The source is an unofficial copy — [Scribd TOC](https://www.scribd.com/document/365559702/Design-Systems)
- [Prior knowledge, unverified this round] Kholmatova's techniques include: name the brand's qualities and trace each to concrete patterns; identify "signature patterns" (small, repeated details that carry the feel, e.g. a particular animation or illustration style); use mood boards and side-by-side comparisons of perceptual elements to align taste; and keep them consistent through a shared vocabulary and examples, not exhaustive rules. Her case studies include FutureLearn and Airbnb.

### Inferences
- A list of dislikes only rules things out and gives an agent nothing to aim at. A positive spec could be:
  - three to five adjectives, each with "means / does not mean"
  - rhythm, as density and spacing tokens with a target ratio
  - three to six signature details with exact values (a rule weight, a corner treatment, a type pairing, a motion curve)
  - reference exemplars (screenshots of his own accepted work)
  - the dislikes kept as anti-examples beside the positive ones
- Accepted work is the best source for signature details. Pull them from what he has approved, not from what he rejected.

### Gaps
- Kholmatova's primary text on systemizing perceptual patterns was not retrieved. It is worth reading directly, from the Smashing ebook or alistapart excerpts.
