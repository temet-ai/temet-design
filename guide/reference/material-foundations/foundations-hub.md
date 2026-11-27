---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Foundations
source: https://m3.material.io/foundations
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [overview]
---

# Foundations

> Foundations inform the basis of any great user interface, from accessibility standards to essential patterns for layout and interaction.

## Page structure

This is a landing page, not an article. It has no tabs, no "On this page" list, no figures in the text capture,
no do / don't pairs, no tables and no token widgets. In order:

1. The site's left navigation (in the raw capture) lists the whole Foundations tree as groups: Overview
   (overview, designing, writing), Building for all, Content design (overview, alt text, global writing,
   notifications, style guide), Customization, Desktop and Watches, XR (design, components), Design tokens,
   Interaction (gestures, inputs, selection, states), Layout (overview, scaffold, grids and spacing,
   breakpoints, bidirectionality and RTL, canonical examples), Usability, Glossary.
2. An H1, "Foundations".
3. One lede sentence under it (the summary above), saying what the section covers.
4. A grid of topic cards, **two per row**, four rows, eight cards. Each row carries a "Copy link" anchor, so
   each row is linkable. Each card is a single link with two parts: the topic name as the card title, then
   **one sentence** saying what the topic is or does. The card links to the topic's first page, not to a
   section index. Cards are in alphabetical order by title:
   - Accessibility: accessible design enables users with diverse abilities to navigate, understand and enjoy a UI.
   - Content design: UX writing and information design make UIs easy to use.
   - Customizing Material: M3 makes brand expression in an interface simpler and more beautiful.
   - Design tokens: tokens store style values like colours and fonts so the same values are used across designs, code, tools and platforms.
   - Interaction states: states are visual indicators that communicate the status of a component or interactive element.
   - Layout: the visual arrangement of elements on the screen.
   - Material A-Z: the key terms and concepts behind Material, A to Z (the glossary).
   - Building for all: building for everyone with everyone (out of alphabetical order, last).
5. The site footer (Material description, social, libraries, archived versions, legal links).

The card grid shows fewer topics (8) than the navigation tree holds (desktop, watches, XR, usability and
others are reachable only from the navigation). On the live site each card carries an illustration; the
text capture shows none, so its look (size, art style) could not be read.

## Rules, guidance and values

The page gives no rules. What it shows by example:

- A section landing page states in one sentence what the section is for.
- Each topic is one card: name plus one sentence that defines the topic (not "learn about X").
- The definitions are written as statements of what the thing is or does ("Layout is the visual arrangement
  of elements on the screen").
- Cards sit in a regular two-column grid in alphabetical order; the card is the whole link.
- The landing page is a door, not a summary: no rules or values are repeated on it.

## Where Apple's guidance differs

No Apple counterpart on this topic (HIG's Foundations landing page was not among R1's notes).

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| foundations-hub-01 | A section landing page opens with an H1 and one sentence saying what the section covers. | adopt | Overview page: one lede sentence per section group (Foundations, Building blocks, Components, Patterns, Templates). | overview |
| foundations-hub-02 | Present each topic as one card: the topic name as title and one sentence defining what it is or does. | adopt | Overview card = thumb + page title + the page's lede first sentence, written as a definition. | overview |
| foundations-hub-03 | The whole card is one link to the topic's first page. | adopt | Card is a single `<a>` to the page's hash route; whole visible shape clickable (interaction). | overview, interaction |
| foundations-hub-04 | Lay cards out in a regular grid of equal cards. | adapt | Material uses two per row; at 1440 px the overview uses a Grid layout item with equal columns sized to the ~250×130 thumbs (BRIEF), so more than two per row; columns end level. | overview, layout |
| foundations-hub-05 | Order cards predictably within a section (Material: alphabetical). | adapt | Follow ia.py order inside each group (it runs basics to composites); keep it the same order as the side navigation. | overview |
| foundations-hub-06 | Make each row or group linkable (copy link anchor). | adopt | Each section group heading on the overview has an id and anchor link. | overview |
| foundations-hub-07 | The landing page repeats no rules or values; it only points to the owning pages. | adopt | Matches BRIEF's "each rule stated once on the page that owns it". | overview |
| foundations-hub-08 | Card definitions are plain statements, sentence case, no selling. | adopt | Writing page rules; BRIEF's "no selling" lede rule. | overview, writing |
| foundations-hub-09 | The navigation tree may list more pages than the landing grid shows. | adapt | Show every ia.py page on the overview, since the guide is small; the side navigation and the overview list the same pages. | overview |
