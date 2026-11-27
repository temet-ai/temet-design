---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Accessibility designing: Overview
source: https://m3.material.io/foundations/designing/overview
also_served_at: [https://m3.material.io/foundations/designing]
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [accessibility, switch, popover-dialog, overview]
---

# Accessibility designing: Overview

> Implement intuitive, accessible layouts, considering structure, color, and flow

## Page structure

First of five tabs (Overview, Color contrast, Structure, Flow, Elements). No "On this page" list; an intro paragraph then two H3 sections: Accessibility markup (one annotated diagram of two switches with numbered captions) and Implementing accessibility (one do / don't pair of screenshots, captioned with "check Do" and "close Don't" and a sentence each). No tables or widgets.

## Rules, guidance and values

Intro: the framework draws on WCAG and industry practice. The tabs' three stages (structure, flow, elements) translate a visual UI into a text-based, linear experience that maps to code. Colour and contrast also support accessible navigation.

### Accessibility markup

- Accessibility markup is part of the design spec documentation.
- Figure: two switches; Tab moves focus to the second switch, Space or Enter changes its state. Captions: 1. switch on with visible focus; 2. switch off with visible focus.

### Implementing accessibility

- Standard platform controls and semantic HTML carry the markup assistive technology needs automatically. Meet each platform's accessibility standards and support its assistive technology, shortcuts and structure.
- Do: use native elements, such as the standard platform dialog (a dialog asking to confirm discarding a calendar event).
- Don't: be wary of non-standard elements for a standard task, such as a banner used in place of the standard dialog to confirm a discard; it needs extra testing to work with assistive technology.

## Where Apple's guidance differs

Apple agrees on every point (apple-foundations/accessibility.md#accessibility-26: prefer familiar behaviours over custom ones).

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| accessibility-designing-overview-01 | Design so the visual UI translates into a linear, text-based experience that maps to code (structure, flow, elements). | adopt | The accessibility page is organised by these three stages. | accessibility |
| accessibility-designing-overview-02 | Accessibility markup (focus, keys, roles, labels) is part of every component spec. | adopt | Each component page's specs and accessibility section give its keys, focus, role and name. | accessibility, overview |
| accessibility-designing-overview-03 | Show visible focus on controls in every state, and document the keys (Tab to focus; Space or Enter to toggle a switch). | adopt | Focus ring in the accent on every state; switch page lists Tab and Space. | switch, interaction, accessibility |
| accessibility-designing-overview-04 | Use standard platform controls and semantic HTML so assistive technology works without extra code. | adopt | c-* classes style native elements (button, input, dialog, a); ARIA only where HTML has no element. | accessibility, interaction |
| accessibility-designing-overview-05 | Support the platform's shortcuts and structure. | adopt | Native keyboard behaviour kept; browser and OS shortcuts never taken (apple-foundations/accessibility.md#accessibility-24). | accessibility |
| accessibility-designing-overview-06 | Do: use the standard dialog for a standard dialog task. Don't: use a non-standard element (a banner) for it. | adopt | Confirmations use the `<dialog>`-based popover-dialog component, never an inline message. | popover-dialog |
