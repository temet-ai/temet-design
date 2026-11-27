---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Bidirectionality & RTL
source: https://m3.material.io/foundations/layout/bidirectionality-rtl
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [layout, text-styles, icons, progress, chart, app-shell, nav-bar, top-bar, text-field, writing]
---

# Bidirectionality & RTL

> Design products that adapt to languages that read right-to-left (RTL)

## Page structure

Single page, no tabs. "On this page": Mirroring, Text rendering, Icons & symbols, Time (sub-sections Media players, Clocks), Canonical layout examples (List-detail, Feed, Supporting pane), Component examples (Badges, Toolbars, App bars, Navigation rail, Expanded navigation rail, Text fields, Chips), Swipe gestures. An intro paragraph before the first section. About 20 figures, mostly paired LTR / RTL screenshots or single RTL screenshots with captions, some numbered (progress, app bars, text field icons). Two "close Don't" figures under Text rendering, each with a note that the example is left untranslated on purpose. One video. No tables or tokens.

## Rules, guidance and values

Intro: over 2 billion people read and write RTL languages (Arabic, Hebrew, Farsi, Urdu). Layouts should support LTR and RTL through mirroring and other practices. Consider the whole experience: global writing, localised voice, culturally appropriate icons. Material components support RTL by naming elements and tokens "leading" and "trailing"; specific RTL cases may need extra configuration.

### Mirroring

- Changing LTR to RTL, flipping horizontally, is mirroring. Elements and text on the left in LTR align right; reading starts top right instead of top left.
- Not everything mirrors: graphs and charts keep LTR direction for Persian and Urdu.
- Figure: a mirrored RTL layout reverses alignment and order of elements.

### Text rendering

- Two parts: alignment (how the text box's edges sit against other elements) and directionality (how text and elements flow inside the box).
- RTL text is usually right-aligned and flows right to left.
- Common problems: text entry, cursor position, punctuation, phone numbers, URLs.
- Bad RTL rendering causes cognitive overload and hurts sentiment and trust.
- Don't: reverse the email username and domain; the domain (@google.com) is always right of the username. Usernames may be written RTL with the cursor moving left.
- Don't: apply LTR directionality to RTL content; it scrambles word order. Content needs both RTL alignment and RTL directionality.

### Icons & symbols

- Mirror directional icons such as back and forward. In Hebrew, timelines and media controls keep LTR.
- Icon meanings vary across cultures (see Material's icon design principles).
- Figure: back and forward mirrored in RTL. Figure: send buttons mirror in RTL; help (question mark) icons mirror in some RTL languages, such as Urdu and Persian.

### Time

- Linear representations of time are often mirrored.
- Linear progress moves right to left for most RTL languages, except Hebrew, where it stays LTR.
- Circular representations of time stay the same. Figure: 1 RTL linear progress fills from the right; 2 circular progress moves clockwise.
- Media players: media controls for video or audio are always LTR. Figure (Urdu): media controls, progress and podcast title LTR, all else RTL.
- Clocks: in RTL the direction of time stays LTR and clocks turn clockwise. For 12-hour clocks place AM/PM on the left. The 24-hour clock is common where the main language isn't English. Clock icons, circular refresh icons and progress indicators with clockwise arrows are not mirrored. Figures: 24-hour and 12-hour clocks turn clockwise but mirror buttons and AM/PM.

### Canonical layout examples

- List-detail: single pane at compact breakpoints, switching between list and detail; two side-by-side panes on large screens; mirrored in RTL.
- Feed: cards in a configurable grid for viewing a lot of content; mirrored in RTL.
- Supporting pane: primary and secondary areas; mirrored in RTL (the supporting pane sits to the left of primary content, its text right-aligned).

### Component examples

- Badges: change position and alignment in RTL; small and large badges sit at the top left of the icon.
- Toolbars: mirror the order of tools (floating toolbar's FAB moves to the left).
- App bars: mirror the layout and flip appropriate icons such as arrows. Figure: 1 centre-aligned and small, 2 medium flexible, 3 large flexible app bars in RTL.
- Navigation rail: on the leading edge, left for LTR, right for RTL.
- Expanded navigation rail: opens from the leading edge (left LTR, right RTL) and includes mirrored icons.
- Text fields: icons optional; leading and trailing icons swap sides with direction. Figure items: 1 icon signifier, 2 valid or error icon, 3 clear icon, 4 voice input icon, 5 dropdown icon, 6 image.
- Chips: input chip leading icon can be an icon, logo or circular image; the trailing icon always aligns to the end side (right LTR, left RTL).

### Swipe gestures

- People swipe horizontally between peer views like tabs and to complete actions. RTL swipes mirror LTR: an action revealed by swiping from the right in LTR is revealed from the left in RTL.
- Android predictive back (swipe left or right to go back or dismiss) mirrors in RTL.

## Where Apple's guidance differs

- Progress in Hebrew: Material keeps linear progress LTR in Hebrew; Apple flips progress controls in RTL with no Hebrew exception (apple-foundations/right-to-left.md#right-to-left-08). Follow Apple: progress fills from the inline start in every RTL locale.
- Hebrew timelines: same point; Apple reverses ordered sequences in RTL (apple-foundations/right-to-left.md#right-to-left-07). Follow Apple.
- Help icon: Material mirrors the question mark in Urdu and Persian. Apple's notes say icons that show text should be localised (apple-foundations/right-to-left.md#right-to-left-16), which covers the question mark as a glyph. Follow Apple: use the locale's question-mark glyph rather than a flip.
- Apple agrees on clocks not mirroring (right-to-left-19), numbers never reversed (right-to-left-06), back and forward flipping (right-to-left-09).

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| layout-bidirectionality-rtl-01 | Support LTR and RTL layouts through mirroring. | adapt | CSS logical properties and flex / grid order so `dir="rtl"` mirrors everything; the cut corners mirror to top right and bottom left (apple-foundations/right-to-left.md#right-to-left-01). | layout, shape |
| layout-bidirectionality-rtl-02 | Name element sides and tokens "leading" and "trailing", not left and right. | adapt | Tokens and class names use start / end (`--pad-inline-start`, `c-x__end`); no `left` / `right` in component CSS. | layout |
| layout-bidirectionality-rtl-03 | Consider writing, voice and culturally appropriate icons as part of RTL support. | adopt | Writing page notes translated string length and tone; icons page notes cultural meaning. | writing, icons |
| layout-bidirectionality-rtl-04 | In RTL, reading starts top right and elements on the left move to the right. | adopt | | layout |
| layout-bidirectionality-rtl-05 | Graphs and charts keep LTR direction for Persian and Urdu. | adapt | Charts keep an LTR time axis by default (`dir="ltr"` on the plot), labels and legend follow the page direction. | chart |
| layout-bidirectionality-rtl-06 | RTL text is right-aligned and flows right to left; set both alignment and directionality. | adapt | `text-align: start` and `dir` on the root, never `text-align: left` (apple-foundations/right-to-left.md#right-to-left-02). | text-styles, layout |
| layout-bidirectionality-rtl-07 | Watch text entry, cursor position, punctuation, phone numbers and URLs in RTL. | adapt | Inputs holding emails, URLs, phone numbers and codes get `dir="ltr"`; mixed strings use `unicode-bidi: isolate` / `<bdi>`. | text-field, text-styles |
| layout-bidirectionality-rtl-08 | Never reverse an email's username and domain order. | adopt | Email fields are `dir="ltr"`, `type="email"`. | text-field, form |
| layout-bidirectionality-rtl-09 | Never apply LTR directionality to RTL content. | adopt | User content gets `dir="auto"`. | text-styles |
| layout-bidirectionality-rtl-10 | Mirror directional icons such as back and forward. | adopt | Mirroring icons tagged in `sprite.html` (apple-foundations/right-to-left.md#right-to-left-09). | icons |
| layout-bidirectionality-rtl-11 | In Hebrew, timelines and media controls keep LTR. | adapt | Apple differs (apple-foundations/right-to-left.md#right-to-left-07): follow Apple: timelines reverse in every RTL locale; media controls stay LTR (row 16). | chart, icons |
| layout-bidirectionality-rtl-12 | Check icon meaning across cultures. | adopt | | icons |
| layout-bidirectionality-rtl-13 | Mirror send icons in RTL. | adopt | Send icon tagged mirroring. | icons |
| layout-bidirectionality-rtl-14 | Mirror the help icon in some RTL languages (Urdu, Persian). | adapt | Apple differs (apple-foundations/right-to-left.md#right-to-left-16): follow Apple: the help icon uses the locale's question-mark glyph, not a flip. | icons |
| layout-bidirectionality-rtl-15 | Linear progress fills right to left in RTL, except Hebrew; circular progress stays clockwise. | adapt | Apple differs (apple-foundations/right-to-left.md#right-to-left-08): follow Apple: linear progress fills from inline start in all RTL locales; any circular indicator stays clockwise. | progress |
| layout-bidirectionality-rtl-16 | Media controls are always LTR. | adopt | Any media control row is `dir="ltr"`. | button |
| layout-bidirectionality-rtl-17 | Clocks stay clockwise; place AM/PM on the left in RTL 12-hour clocks; prefer 24-hour where the main language isn't English. | adapt | Times formatted with `Intl.DateTimeFormat` for the locale, which sets 12/24 h and AM/PM placement; default 24-hour. | writing, data-table |
| layout-bidirectionality-rtl-18 | Don't mirror clock, circular refresh or clockwise-arrow icons. | adopt | Tagged non-mirroring in `sprite.html` (apple-foundations/right-to-left.md#right-to-left-19). | icons |
| layout-bidirectionality-rtl-19 | List-detail, feed and supporting-pane layouts mirror in RTL. | adapt | The Split layout and the side pane sit on the inline end and flip with `dir`. | layout, app-shell, panel |
| layout-bidirectionality-rtl-20 | Badges move to the other side of their icon in RTL. | adopt | Badge positioned with `inset-inline-end`. | nav-item, icons |
| layout-bidirectionality-rtl-21 | Mirror the order of tools in a toolbar. | adopt | Toolbar is a flex row; order follows `dir`. | top-bar, page-header |
| layout-bidirectionality-rtl-22 | Mirror the app bar layout and flip arrow icons. | adopt | | top-bar |
| layout-bidirectionality-rtl-23 | Navigation rail and its expanded form sit on the leading edge (right in RTL) with mirrored icons. | adopt | Nav bar is the first grid column of the app shell, so it moves to the right under `dir="rtl"`. | nav-bar, app-shell |
| layout-bidirectionality-rtl-24 | Text field leading and trailing icons swap sides with direction. | adopt | | text-field, select |
| layout-bidirectionality-rtl-25 | A chip's trailing icon always sits at the end side. | adopt | Applies to removable filter tokens. | button, form |
| layout-bidirectionality-rtl-26 | Swipe gestures and predictive back mirror in RTL. | leave | outside the desktop-only scope: touch gestures and Android predictive back. | - |
