---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Accessibility overview: Assistive technology
source: https://m3.material.io/foundations/overview/assistive-technology
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [accessibility, interaction, icons]
---

# Accessibility overview: Assistive technology

> Accessible design enables users with diverse abilities to navigate, understand, and enjoy a UI

## Page structure

Second tab of Overview. One "On this page" section, Assistive technology, with an intro paragraph, one annotated diagram (icons with their target area drawn beyond the icon) and its caption, then "Common forms of assistive technologies" with three H4 entries: Keyboard, Screen readers, Switch input. No do / don't pairs, tables or widgets.

## Rules, guidance and values

### Assistive technology

- Assistive technology increases, maintains or improves the functional capabilities of disabled people: keyboards, screen readers, braille displays, tracking input, magnifiers, voice input.
- Figure: icons with their target area marked beyond the icon's visible size. Interactive elements such as icons need targets sized for different input methods; the expanded perimeter makes the action easier to hit.

### Common forms of assistive technologies

- **Keyboard**: hardware or software directional controllers (keyboard, D-pad, trackball) move from selection to selection in a linear order.
- **Screen readers**: read text aloud or to a braille display (Google's TalkBack is the example). Used by people with vision impairments, reading difficulty, or who temporarily cannot read. They speak visible content (paragraph and button text) and hidden content (alt text for icons, headings). Label content so the screen-reader or text-only version works well.
- **Switch input**: switches scan items on screen, highlighting each in turn until the person selects. Android's Switch Access replaces the touchscreen with one or more switches.

## Where Apple's guidance differs

Apple agrees on every point (apple-foundations/accessibility.md#accessibility-23, #accessibility-25). Target size is covered in accessibility-designing-structure.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| accessibility-overview-assistive-technology-01 | Design for the range of assistive technology: keyboard, screen reader, braille display, tracking input, magnifier, voice input. | adopt | The accessibility page lists them and tests with keyboard only and a screen reader (Orca, NVDA, VoiceOver for web). | accessibility |
| accessibility-overview-assistive-technology-02 | An interactive icon's target extends beyond its visible bounds. | adapt | Icon buttons keep a 28 px minimum target (system minimum) around a smaller glyph; the whole target is clickable. | interaction, icons, button |
| accessibility-overview-assistive-technology-03 | Support linear keyboard (and directional controller) movement between selections. | adopt | Every interactive element is reachable by Tab in a logical order with a visible focus ring. | accessibility, interaction |
| accessibility-overview-assistive-technology-04 | Label visible and hidden content (icon alt text, headings) so a screen reader or text-only version works. | adopt | Accessible names for every control and icon; real heading elements. | accessibility |
| accessibility-overview-assistive-technology-05 | Support switch input that scans items in turn. | adapt | No switch API on the web: met by a logical focus order, keyboard operation, and no hover-only or timed actions (as apple-foundations/accessibility.md#accessibility-25). | accessibility |
