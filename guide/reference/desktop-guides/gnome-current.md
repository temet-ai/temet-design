---
session_id:
  - 011d7977-04a6-4316-a0ca-81b226b09cf3
title: "GNOME Human Interface Guidelines: GNOME Human Interface Guidelines (index)"
document: gnome-current
chapters:
  - GNOME Human Interface Guidelines (index)
  - Design Principles (principles)
  - Tools & Resources (resources)
source: https://developer.gnome.org/hig/
pages: 3
read: in full
---

# GNOME Human Interface Guidelines (index) (GNOME HIG (current))

## What it covers
The front page says what the HIG is for and how it is organised; Design Principles states the four principles that govern GNOME design; Tools & Resources lists the apps, toolkit demos and templates for GNOME design work. Pages in order: index, principles, resources. Each page has a `###` heading below, with its own sections as `####`.

## Principles
- Design for People: be inclusive of physical abilities, cultures and device form factors; require little specialist knowledge.
- Make it Simple: the best apps do one thing and do it well; simplicity applies to each view and element and to the app as a whole.
- Reduce User Effort: do automatically what can be done automatically; anticipate needs.
- Be Considerate: anticipate and prevent mistakes; allow undo instead of confirmation; respect time and attention.

## Rules and values
### GNOME Human Interface Guidelines (index)
#### GNOME Human Interface Guidelines
- The HIG is the primary source of design documentation for creating software with the GNOME development platform. It is aimed at app designers and developers.
#### Platform Definition
- The HIG is meant to be used with recent versions of the GNOME platform, in particular GTK 4 and Libadwaita.
#### Content Overview
- Five sections: Design principles (basic design rules and goals; the place to start), Resources (tools and assets for design work), Guidelines (standard conventions: writing text, using icons, app identities, input types), Patterns (elements from which designs are composed, in four types: containers, navigation, feedback, controls), Reference (standard keyboard shortcuts and UI colours).
#### Contribute
- Issues and changes go through the HIG project on GNOME's GitLab instance.

### Design Principles (principles)
#### Intro
- The HIG reflects a design tradition built on over 20 years of experience making user-facing software. Designers and developers are encouraged to learn the philosophy.
#### Design for People
- People are at the heart of GNOME design. Be as inclusive as possible: accommodate different physical abilities, cultures and device form factors.
- Software should require little specialist knowledge and technical ability.
- The drive to be accommodating runs through every other principle.
- Figure: illustration for the principle (no values).
#### Make it Simple
- The best apps do one thing and do it well. This needs insight into the app's goals: how it is used and how it fits into people's lives.
- Resist the pull to build an app that suits all people in all situations. Focus on one situation, one type of experience.
- Do not overwhelm people with too many elements at once. Use progressive disclosure and navigation structures to give a guided experience.
- Frequently used actions should be close at hand; less important actions further away.
#### Reduce User Effort
- If something can be done automatically, do it automatically.
- Minimise the number of steps in a task.
- Reduce what people must remember: tabs, recently used lists and automatic suggestions are effective.
- Keep text short and to the point.
#### Be Considerate
- Try to anticipate and prevent mistakes.
- Allow destructive actions to be undone instead of asking for confirmation.
- Respect people's time and attention; do not interrupt or distract them unnecessarily.

### Tools & Resources (resources)
#### General Resources
- Colour palette in Inkscape/GIMP format, plus a reference table (see the Palette page).
#### Apps
- Icon Library: find icons for GNOME UI. Typography: choose text styles and commonly used characters. App Icon Preview: app icon creation assistant. Symbolic Preview: symbolic icon creation assistant. Color Palette: reference for the GNOME colour palette.
#### Toolkit
- Adwaita Demo: libadwaita demo app (gnome-nightly flatpak repository; packaged by some distributions as adwaita-1-demo).
- GTK inspector: inspects any GTK app.
#### SVG Templates & Examples
- App mockup template (SVG) and app icon template (SVG) are starting points for mockups and icons.
- GNOME design work is public and may be reused, but not all of it is up to date or follows the latest recommendations.

## For this system
| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| gnc-00-01 | Design for people: be inclusive of physical abilities, cultures and form factors; require little specialist knowledge. | adopt | | principles, accessibility |
| gnc-00-02 | Each app does one thing well; resist serving all people in all situations; focus on one situation. | adopt | | principles, overview |
| gnc-00-03 | Do not overwhelm with elements at once; use progressive disclosure and navigation to guide. | adopt | | principles, layout |
| gnc-00-04 | Keep frequently used actions close at hand and less important actions further away. | adopt | | principles, layout |
| gnc-00-05 | Do automatically what can be done automatically. | adopt | | principles |
| gnc-00-06 | Minimise the steps a task needs. | adopt | | principles |
| gnc-00-07 | Reduce what people must remember (tabs, recents, suggestions). | adopt | | principles, interaction |
| gnc-00-08 | Keep text short and to the point. | adopt | | principles, writing |
| gnc-00-09 | Anticipate and prevent mistakes. | adopt | | principles, interaction |
| gnc-00-10 | Allow destructive actions to be undone instead of asking for confirmation. | adopt | | principles, popover-dialog, messages |
| gnc-00-11 | Respect people's time and attention; do not interrupt or distract unnecessarily. | adopt | | principles, messages |
| gnc-00-12 | Target GTK 4 and Libadwaita as the platform. | leave | outside the desktop-only scope: names a toolkit platform, not a design rule; this system is built from tokens and `c-*` classes | - |
| gnc-00-13 | Provide reference tools: icon library, typography app, palette reference, demo app, SVG templates. | adapt | The guide itself is the reference: tokens and component pages stand in for the apps; no separate tools | overview |
