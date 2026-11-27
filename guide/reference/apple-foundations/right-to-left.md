---
session_id:
  - 4c4a4f2f-b4db-4b73-b669-8f22155a0135
title: Right to left
source: https://developer.apple.com/design/human-interface-guidelines/right-to-left
json: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/right-to-left.json
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [layout, text-styles, typography, icons, progress, button, nav-item, images, data-table, top-bar, shape, menu, chart]
---

# Right to left

> Support right-to-left languages like Arabic and Hebrew by reversing your interface as needed to match the reading direction of the related scripts.

## Page structure

An introduction says system frameworks flip standard components automatically, then sections: Text alignment, Numbers and characters, Controls, Images, Interface icons. Nearly every rule has a side-by-side figure pair of an LTR layout and its RTL mirror, captioned; where one side is wrong, the do is marked with a checkmark image and the don't with an X-in-a-circle image. Interface icons shows sets of LTR and RTL symbol variants, and Latin, Hebrew and Arabic versions of text-bearing icons.

## Rules and best practices

### (Introduction)

- People who choose a language for the device or the app expect the interface to adapt.
- System UI frameworks support RTL by default and flip system components automatically; with system elements and standard layouts you may need no changes.
- To fine-tune layout or adapt to currencies, numerals or mathematical symbols used in RTL locales, follow these guidelines.

### Text alignment

- **Adjust text alignment to match the interface direction, if the system doesn't do so automatically.** If text is left-aligned with content in LTR, right-align it to match the mirrored content in RTL. Figure pair: left-aligned text above a content area in LTR; right-aligned in RTL, with the placeholder image not flipped.
- **Align a paragraph based on its language, not on the current context.** A paragraph is three or more lines. Misaligned paragraphs are hard to read: right-aligning LTR text hides the start of each line. Keep one- and two-line text blocks aligned to the current context's reading direction; align paragraphs to their language. Figure (do): in RTL, Arabic paragraph right-aligned and English paragraph left-aligned. Figure (don't): both right-aligned.
- **Use a consistent alignment for all text items in a list.** Reverse the alignment of every item in a list, including items in a different script. Figure (do): all bars right-aligned. Figure (don't): one item left-aligned among right-aligned items.

### Numbers and characters

- RTL languages use different number systems: Hebrew uses Western Arabic numerals; Arabic may use Western or Eastern Arabic numerals, varying by country, region and area within a country. Figures: 1 2 3 in Western Arabic and Eastern Arabic numerals.
- Apps about mathematics or number-centric topics should find the right display for each locale; others can rely on system number representations.
- **Don't reverse the order of numerals in a specific number.** Digits in a specific number ("541", a phone number, a credit card number) always appear in the same order, whatever the language or surrounding content. Figures: "order number 123456" in Latin; 12345 in Hebrew; in Arabic with Western and with Eastern Arabic numerals.
- **Reverse the order of numerals that show progress or a counting direction; never flip the numerals themselves.** Progress bars, sliders and rating controls with numerals: reverse the order of the numerals to match the flipped control; also reverse a sequence of numerals that communicates an order. Figures: five-star rating with 1 to 5 from the left in Latin; from the right in Arabic (Eastern), Hebrew and Arabic (Western), with filled stars starting from the right.

### Controls

- **Flip controls that show progress from one value to another.** People see forward progress as moving in their reading direction, so flip sliders and progress indicators in RTL, and reverse the positions of glyphs or images showing the beginning and end values. Figure pair: volume slider with quiet speaker left and loud right in LTR; in RTL quiet right, loud left, speakers facing left.
- **Flip controls that help people navigate or access items in a fixed order.** In RTL a back button points right so screen flow matches reading order; next and previous buttons for an ordered list flip too.
- **Preserve the direction of a control that refers to an actual direction or points to an onscreen area.** A control meaning "to the right" always points right.
- **Visually balance adjacent Latin and RTL scripts when necessary.** In buttons, labels and titles, Arabic or Hebrew can look too small next to uppercased Latin text because they have no uppercase. Increasing the RTL font size by about 2 points often balances it. Figures: three "download" buttons (Latin all caps, Arabic, Hebrew) at the same size, the RTL labels looking small; then with Arabic and Hebrew slightly larger, balanced.

### Images

- **Avoid flipping images like photographs, illustrations, and general artwork.** Flipping often changes meaning; flipping a copyrighted image could be a violation. If content is strongly tied to reading direction, create a new version instead. Figure (do): a globe with the Eastern hemisphere as is. Figure (don't): the globe flipped, Africa on the far right.
- **Reverse the positions of images when their order is meaningful.** Images in chronological, alphabetical or favourite order reverse positions in RTL to keep the order's meaning. Figure pair: a card with a title, an image grid and a row of five shapes (heart, circle, star, square, triangle) from the left in LTR, and from the right in RTL.

### Interface icons

- SF Symbols supplies RTL variants and localized symbols for Arabic and Hebrew among others; custom symbols can specify their directionality. Figures: LTR and RTL variants of directional symbols (bulleted list, book with spine, text field with pencil, window title bar with dots, a toggle-like shape).
- **Flip interface icons that represent text or reading direction.** If an icon uses left-aligned bars for text in LTR, right-align them in RTL. Figure pair: a rectangle with left-aligned lines and its right-aligned variant.
- **Consider creating a localized version of an interface icon that displays text.** Icons with letters or words (font size choice, signature) need a localized version; SF Symbols has Latin, Hebrew and Arabic versions of the signature, rich-text and I-beam pointer symbols. Figures: Latin (X then signature to the right, capital A, A left of an I-beam), Hebrew (Alef, mirrored), Arabic (Ain and Dad, mirrored). If a custom icon uses letters or words for a concept unrelated to reading or writing, design an alternative without text.
- **Flip an interface icon that shows forward or backward motion.** Movement in reading direction reads as forward, the opposite as backward; flip icons depicting forward or backward motion. Example: a speaker icon shows sound waves emanating forward; in LTR the waves come from the left, so in RTL the icon flips to show them coming from the right. Figure pair: speaker with waves to the right; with waves to the left.
- **Don't flip logos or universal signs and marks.** A flipped logo confuses and can have legal repercussions; always show a logo in its original form, even if it includes text. Universal symbols like the checkmark keep a consistent appearance. Figures: the Apple TV logo; a checkmark.
- **In general, avoid flipping interface icons that depict real-world objects.** Unless the object indicates directionality, don't flip familiar items: clocks work the same everywhere. Icons slanted for right-handed use need not flip; most people are right-handed and flipping may confuse. Figures: a clock, a pencil, a game controller.
- **Before merely flipping a complex custom interface icon, consider its individual components and the overall visual balance.** Some components (badge, slash, magnifying glass) must follow the visual language regardless of localization: SF Symbols uses the same backslash for prohibition or negation in LTR and RTL versions (figure: speaker pointing right and left, same backslash). Other components must flip, or move: a badge that represents actual UI flips when the UI flips; a badge that modifies meaning should be checked for whether flipping keeps meaning and balance. Figures: shopping cart facing right with plus badge top right (do); cart facing left with badge still top right, unbalanced (don't); cart facing left with badge top left (do). For a component that implies handedness, like a tool, keep the tool's orientation while flipping the base image if necessary. Figure pair: a document with a magnifying glass at about 135 degrees, dot and lines mirrored, glass orientation unchanged.

## Platform considerations

### macOS

No additional considerations for macOS.

### Other platforms

- No additional considerations for iOS, iPadOS, tvOS, visionOS or watchOS.

## For this system

The system is not localised into an RTL language today. These practices are adopted so that layout and icons are direction-ready: CSS logical properties (`margin-inline-start`, `inset-inline-end`, `text-align: start`) in place of left and right, and `dir="rtl"` on the root flips the layout.

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| right-to-left-01 | Standard components flip automatically in RTL; build on them so little changes. | adapt | Components use logical properties and flexbox/grid order so `dir="rtl"` mirrors them with no extra CSS; the cut-corner token mirrors to top right and bottom left. | layout, shape |
| right-to-left-02 | Align text to the interface direction: left in LTR, right in RTL, mirroring content; images inside are not flipped. | adapt | `text-align: start`, never `left`. | text-styles, layout |
| right-to-left-03 | Align paragraphs (three or more lines) by their language; one- and two-line blocks follow the context direction. | adapt | Mark foreign-language paragraphs with `lang` and `dir="auto"` so they align to their own script. | text-styles |
| right-to-left-04 | Use one alignment for every item in a list, including items in a different script. | adopt | | layout, menu, data-table |
| right-to-left-05 | Display numbers per locale (Western or Eastern Arabic numerals) where the app is number-centric; otherwise use system representation. | adapt | Format numbers with `Intl.NumberFormat` for the locale. | data-table, chart |
| right-to-left-06 | Never reverse the digits of a specific number (541, phone, card numbers). | adapt | Wrap numbers in `dir="ltr"` or `unicode-bidi: isolate` inside RTL text. | data-table, text-styles |
| right-to-left-07 | Reverse the order of numerals that show progress or counting direction (ratings, sliders, ordered sequences); never flip the numerals themselves. | adopt | | progress, chart |
| right-to-left-08 | Flip controls that show progress from one value to another (sliders, progress indicators) and swap their start and end glyphs. | adopt | Progress fills from the inline start. | progress |
| right-to-left-09 | Flip controls that navigate a fixed order: back points right in RTL; next and previous flip. | adopt | Back, previous and next icons are mirrored variants in `sprite.html`. | button, nav-item, top-bar, icons |
| right-to-left-10 | Preserve the direction of a control that means a real direction or points to an onscreen area. | adopt | Such icons are marked non-mirroring. | icons |
| right-to-left-11 | Balance Arabic or Hebrew next to uppercased Latin by increasing the RTL font size by about 2 pt. | adapt | +2 px on RTL-script labels via a `:lang(ar), :lang(he)` rule; the system does not use tracked all-caps labels, so this rarely applies. | typography |
| right-to-left-12 | Don't flip photographs, illustrations or general artwork; make a new version if content is tied to reading direction. | adopt | | images |
| right-to-left-13 | Reverse positions of images whose order is meaningful (chronological, alphabetical, favourite). | adopt | Grid and flex order follows `dir`. | images, layout |
| right-to-left-14 | Provide RTL variants and declare directionality for custom icons. | adapt | Each icon in `sprite.html` is tagged mirroring or non-mirroring; mirroring ones flip with `transform: scaleX(-1)` under `[dir=rtl]` or have a drawn RTL variant. | icons |
| right-to-left-15 | Flip icons that represent text or reading direction (left-aligned bars become right-aligned). | adopt | | icons |
| right-to-left-16 | Localize icons that display text (signature, rich text, I-beam); for concepts unrelated to reading, design an icon without text. | adopt | | icons |
| right-to-left-17 | Flip icons that show forward or backward motion (speaker waves). | adopt | | icons |
| right-to-left-18 | Don't flip logos or universal marks such as the checkmark. | adopt | | icons, images |
| right-to-left-19 | Don't flip icons of real-world objects (clock) or right-handed tools (pencil). | adopt | | icons |
| right-to-left-20 | In complex icons consider components: keep slashes and handed tools as is; flip or move a badge that depicts UI; move a badge so the flipped icon stays balanced. | adopt | | icons |
