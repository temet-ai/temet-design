---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Accessibility overview: Principles
source: https://m3.material.io/foundations/overview/principles
also_served_at: [https://m3.material.io/foundations/overview]
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [accessibility, overview]
---

# Accessibility overview: Principles

> Accessible design enables users with diverse abilities to navigate, understand, and enjoy a UI

## Page structure

Two tabs: Principles (this note) and Assistive technology. "On this page": Accessibility & Material Design; Principles for accessible design. The second section has three titled principles, each two short paragraphs followed by one decorative 3D illustration (liquid head silhouette, a cube over a hole, a foam puzzle-piece figure). No do / don't pairs, no tables, no token widgets. Ends with previous / next links.

## Rules, guidance and values

### Accessibility & Material Design

- "Accessibility by default" is a core design value. Accessibility requirements live across the component pages and guidelines, not only on this page.
- Accessibility work improves usability for everyone, including people with low vision, blindness, hearing impairments, cognitive impairments, motor impairments, and situational disabilities (a broken arm is the example).
- Accessibility standards are built into the components, so they are the foundation for inclusive products. Anticipating a wide range of experiences and disabilities up front avoids costly redesigns, cuts tech and design debt, and saves resources.

### Principles for accessible design

Approaches to anticipate, include and respond to people's needs, across design, development, collaboration and co-creation.

- **Honor individuals.** One universal default rarely suits everyone. Build customizable features into the default so people can adapt it; give them freedom to choose. Needs change over a day, a year, a life, so support varying preferences and choices.
- **Learn before, not after.** Before defining solutions, research (formal and informal) the needs of people with a wide range of abilities and experiences, to reduce bias and find creative ways to give access to people outside prevailing norms. Anticipate as many outcomes as possible up front; when problems still appear, treat the unexpected outcomes as research to learn from and recover.
- **Requirements as a starting point.** WCAG's minimums serve specific needs but are a floor, not the goal. Features born from access needs (dark mode, text-to-speech, speech-to-text) went on to serve many; treat requirements as opportunities rather than constraints.

## Where Apple's guidance differs

Apple agrees on every point (apple-foundations/accessibility.md#accessibility-01 states the same intuitive, perceivable, adaptable aims; inclusion.md covers designing for a range of people).

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| accessibility-overview-principles-01 | Accessibility is a default, built into every component, not an add-on. | adopt | Every component page has an accessibility section (`bp()`), and the c-* classes carry focus, names and contrast by default. | accessibility, overview |
| accessibility-overview-principles-02 | Design for low vision, blindness, hearing, cognitive and motor impairments and situational disabilities. | adopt | The accessibility page names these groups and which rules serve each. | accessibility |
| accessibility-overview-principles-03 | Anticipate needs up front to avoid redesigns and debt. | adopt | Accessibility criteria are written before a component is built, in its guide page. | accessibility |
| accessibility-overview-principles-04 | Honor individuals: let people adapt the default (customizable features, room to choose). | adapt | The web equivalent: honour browser and OS settings (text size, zoom, `prefers-contrast`, `prefers-reduced-motion`); density comfortable 40 px or compact 32 px as a user choice. Light theme only, so no theme switch. | accessibility, layout |
| accessibility-overview-principles-05 | Learn before, not after: research the needs of people with a wide range of abilities before defining solutions, and learn from unexpected outcomes. | adopt | Stated as process guidance on the accessibility page; test with keyboard and screen reader before calling a component done. | accessibility |
| accessibility-overview-principles-06 | Treat WCAG minimums as a floor and a starting point, not the target. | adopt | The guide states WCAG 2.2 AA as the floor; rules above it (status icon plus word plus colour) go further. | accessibility |
