---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Accessibility designing: Elements
source: https://m3.material.io/foundations/designing/elements
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [accessibility, button, link, icons, images, progress, status-label, writing]
---

# Accessibility designing: Elements

> Implement intuitive, accessible layouts, considering structure, color, and flow

## Page structure

Fifth tab of Designing. One "On this page" section, Labeling elements, with H3 lists (which elements need labels, which do not, no role names, language) then "How to add labels" in three numbered H4 steps. Figures: icon buttons with labels and roles, a do / don't pair (microphone "Voice search" vs "Microphone"), decorative icons marked hide, and a lone don't ("Got it button"). Pairs are captioned "check Do" and "close Don't". No tables or widgets.

## Rules, guidance and values

### Labeling elements

Define and label elements so AT users understand function; labels define roles and mark decorative elements.

- **Visual elements that need labels**: interactive icons or buttons with no visible text or too little context (a pencil edit button); interactive images; visual cues (progress bars, error handling); meaningful icons (status icons); meaningful images (diagrams, substantive photos, illustrations).
- **Text elements that need extra context**: generic links ("Learn more"); buttons with generic text ("Save" when several are on a page).
- **Elements that need no label**: non-interactive UI text (read automatically); buttons with sufficient text ("Download image").
- **Don't include the element name**: no role (button, menu) in the label; the role is added automatically.
- **Label language style**: "accessibility label" covers ARIA labels and alt attributes, translated to each platform's type; "role" covers component control types and ARIA roles.

### How to add labels

1. **Label elements**: labels concisely describe content, purpose and behaviour, so the text experience matches the visual one. Figure: icon-button labels describe purpose, not appearance (not "magnifying glass").
2. **Labels for meaningful images and interactive elements**: label visuals that convey meaning; concise, descriptive, giving content and context; applies to infographics and instructive images in support docs.
   - Do: "Voice search" for a microphone icon: the task (search) plus the input method (voice).
   - Don't: "Microphone", and don't include the element type (button, menu) in the label.
   - **Hiding images**: mark decorative icons and images that add nothing for a visually impaired user as decorative, hidden in code. Figure: menu icons labelled N/A, hide.
3. **Assign a role**: on web, ARIA roles for all interactive elements; off web, roles from design-system components (button, slider, menu). Roles turn intended interaction into engineering action; elements that look alike may behave differently. A role sets the user's expectations. Don't: "Got it button" with role Button reads "Got it button button".

## Where Apple's guidance differs

Apple agrees on every point and adds that visible label text should match the accessible name so voice control can target it (apple-foundations/accessibility.md#accessibility-21). Follow both.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| accessibility-designing-elements-01 | Icon-only or low-context buttons have an accessible label. | adopt | `aria-label` on every icon button, plus a tooltip with the same words. | button, icons, tooltip |
| accessibility-designing-elements-02 | Interactive images have a label. | adopt | | images |
| accessibility-designing-elements-03 | Visual cues (progress, error states) have a label. | adopt | Progress has an accessible name and value; errors are linked to their field. | progress, form, text-field |
| accessibility-designing-elements-04 | Meaningful icons (status icons) have a label. | adapt | Status is icon plus word plus colour, so the visible word is the name and the icon is hidden; a status icon alone never appears. | status-label, icons |
| accessibility-designing-elements-05 | Meaningful images (diagrams, photos, illustrations) have a label. | adopt | Alt text; charts also carry a data table or summary. | images, chart |
| accessibility-designing-elements-06 | Generic links ("Learn more") get extra context in their label. | adopt | Prefer specific visible link text; else extra context in the name. | link, writing |
| accessibility-designing-elements-07 | Repeated generic buttons ("Save" several times) get context in their label. | adopt | | button, writing |
| accessibility-designing-elements-08 | Non-interactive text and self-describing buttons need no extra label. | adopt | No redundant `aria-label` that overrides visible text. | accessibility |
| accessibility-designing-elements-09 | Never put the role ("button", "menu") in a label. | adopt | | accessibility, writing |
| accessibility-designing-elements-10 | Labels concisely describe content, purpose and behaviour. | adopt | | writing, accessibility |
| accessibility-designing-elements-11 | Icon labels describe purpose, not appearance ("Search", not "magnifying glass"). | adopt | | icons, button |
| accessibility-designing-elements-12 | Do: name the task and input method ("Voice search"). Don't: name the object ("Microphone"). | adopt | | writing, icons |
| accessibility-designing-elements-13 | Infographics and instructive images get concise, descriptive labels with content and context. | adopt | | images |
| accessibility-designing-elements-14 | Decorative icons and images are hidden from AT. | adopt | `aria-hidden="true"` on sprite icons next to text; `alt=""` on decorative images. | icons, images |
| accessibility-designing-elements-15 | Every interactive element has a role: native element first, ARIA role where HTML has none. | adopt | | accessibility, interaction |
| accessibility-designing-elements-16 | Elements that look alike but behave differently get different roles (a link styled as a button stays a link). | adopt | | button, link |
| accessibility-designing-elements-17 | Visible label text matches the accessible name. | adopt | From Apple (apple-foundations/accessibility.md#accessibility-21). | accessibility, button |
