---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Accessibility writing & text: Best practices
source: https://m3.material.io/foundations/writing/best-practices
also_served_at: [https://m3.material.io/foundations/writing]
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [writing, images, accessibility, colour, chart]
---

# Accessibility writing & text: Best practices

> Ensure text is helpful, clear, and resilient to change

## Page structure

First of three tabs (Best practices, Text truncation, Text resizing). "On this page": Accessibility text; Text color. Accessibility text has H3s Adjacent text, Captions, Embedded text in images, Alternative text, each with one annotated card figure (numbered parts: image, caption, adjacent text). Labels used: "check Do" (captions, alt text) and "exclamation Caution" (embedded text); no don'ts. Text color has one numbered illustration (SIM card install, essential vs non-essential parts). No tables or widgets.

## Rules, guidance and values

### Accessibility text

Text used by screen readers (TalkBack on Android, VoiceOver on iOS, JAWS on desktop), which read on-screen text and elements, visible and non-visible alternative text.

- **Adjacent text**: text in and around an image should present its key information. Figure parts: 1 image, 2 caption, 3 adjacent text.
- **Captions**: text below an image giving context on how it relates to the content; sighted and screen-reader users both rely on them. Do: use captions to help readers relate the image to the content.
- **Embedded text in images**: screen readers cannot read it; put essential embedded information in the alt text. Caution: don't embed essential information where a screen reader can't reach it, such as text inside an image (figure: caption overlaid on the image).
- **Alt text**: a short code label, up to 125 characters, describing an image for people who can't see it. No "image of" or "picture of". Read aloud in place of the image; also shown when the image fails to load. Include targeted keywords (also helps SEO). Do: an informative short phrase, e.g. "A DJ performs a set under lights and lasers".

### Text color

- **Essential and non-essential elements**: in informative images, essential information needs 3:1 contrast for large text and 4.5:1 for small text. Figure: 1 essential, text meets all contrast and size requirements; 2 essential, the instructional drawing follows contrast guidelines; 3 non-essential, decorative background elements need not meet contrast requirements.

## Where Apple's guidance differs

- Large-text threshold for 3:1: Apple counts from 18 pt or bold (apple-foundations/accessibility.md#accessibility-07). Follow Apple.
- Otherwise Apple agrees (apple-foundations/accessibility.md#accessibility-13: images have alt text).

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| accessibility-writing-best-practices-01 | Write for screen readers as well as the eye: visible text and alternative text are both read. | adopt | | writing, accessibility |
| accessibility-writing-best-practices-02 | Text in and around an image presents its key information. | adopt | | images, writing |
| accessibility-writing-best-practices-03 | Do: use captions to say how an image relates to the content. | adopt | Figure captions in the caption text style below the image. | images, reading-page |
| accessibility-writing-best-practices-04 | Don't put essential information only as text inside an image; if it is there, repeat it in the alt text. | adopt | Labels in charts and diagrams are live text, not baked into pixels. | images, chart |
| accessibility-writing-best-practices-05 | Alt text is a short phrase, at most 125 characters. | adopt | | images, writing |
| accessibility-writing-best-practices-06 | Alt text never starts "image of" or "picture of". | adopt | | images, writing |
| accessibility-writing-best-practices-07 | Alt text says what the image shows, informatively, with the words people would look for. | adopt | | images, writing |
| accessibility-writing-best-practices-08 | Essential information in informative images meets 4.5:1 for small text and 3:1 for large text and graphics. | adapt | Apple differs (apple-foundations/accessibility.md#accessibility-07): follow Apple: large means 18 pt (24 px) or bold. | colour, images, chart |
| accessibility-writing-best-practices-09 | Purely decorative parts of an illustration need not meet contrast. | adopt | Decorative parts are also hidden from AT. | images, colour |
