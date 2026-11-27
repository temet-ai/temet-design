---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Typography: Applying type
source: https://m3.material.io/styles/typography/applying-type
section: Styles
read: in full
applies_to_desktop: yes
guide_pages: [typography, text-styles, accessibility, link, icons]
---

# Typography: Applying type

> Use typography to make content readable and beautiful

## Page structure

Applying type tab of the five-tab Typography page. "On this page": Applying type; Roles; Typesetting; Ensuring readability; Using Material Symbols with typography; Accessibility. Roles has five subsections (Display, Headline, Title, Body, Label), each a short paragraph and two or three captioned example figures (cards, app bars, articles, nav bars). Typesetting has two methods, each with diagrams, one "check Do" caption and a numbered three-step list (Line height, Centering, Spacing) with a diagram. Readability uses captioned ratio figures and a numbered pair (proportional vs tabular). Accessibility has contrast figures and colour-role diagrams. No don'ts, no tables, no token widgets.

## Rules, guidance and values

### Applying type

Five roles named for their purpose (display, headline, title, label, body), each in large, medium and small. Together they make a clear page hierarchy across devices.

### Roles

- **Display**: largest text on screen; reserved for short, important text or numerals; works best on large screens. Consider a more expressive face (even handwritten or script). Set the appropriate optical size if available. Figures: Bagel Fat One as a display face; a card using a display size; Anton set large above text to entice readers.
- **Headline**: short, high-emphasis text on smaller screens; marks primary passages or important regions. May use expressive faces if line height and letter spacing keep it readable. Figures: Anton headline on a phone; a contact name in a contact card; a dialog using a headline style.
- **Title**: smaller than headline; medium-emphasis, relatively short text; divides secondary passages or regions. Use caution with expressive faces (display, handwritten, script). Figures: a news article title (Bebas Neue); a top app bar with the contact name; a category header "Top News".
- **Body**: longer passages. Use faces meant for body text, readable at small sizes and comfortable over long passages. Avoid expressive or decorative fonts for body. Captions: body styles must be readable for long passages; body through an article; body through a setup flow.
- **Label**: smaller utilitarian styles for text inside components or very small text in content such as captions. Buttons use label large. Labels must read quickly at small sizes. Figures: buttons in a compact window; a music player timecode; nav bar destination labels.

### Typesetting

Vertical typesetting relies on padding, bounding boxes and baselines. Take engineering and platform conventions into account for typesetting, text resizing, density and adaptive layouts.

**Padding and bounding boxes** (for web and iOS where applicable; design tools vary and must be reconciled with engineering):
- On the web, line height and bounding box height are the same; text is vertically centred in the box by CSS half-leading.
- Text position is not set directly but by the box and the font metrics.
- Padding is the space between elements (image to box, inner box edge to text). Figure: 20 dp padding above text.
- Specify distances from fixed reference points such as the container edge; on the web automate this with Sass or CSS.
- check Do: use line-height, padding and container measurements to set type on the web and iOS.
- Steps: 1. Line height, measure the box height. 2. Centering, equal top and bottom padding via centre alignment. 3. Spacing, use box height plus top and bottom padding to set spacing.

**Baseline** (for Android or platform-agnostic specs):
- The baseline is the invisible line text rests on; Material uses it to measure vertical distance between text and elements.
- On Android, distances to baselines give accurate implementation; baselines also communicate position between designers regardless of tool.
- check Do: Android screens rely on distance to baselines for spacing.
- Steps: 1. Line height, baseline to baseline. 2. Centering, specify centre alignment rather than measuring to the baseline. 3. Spacing, distance from a reference point to the baseline.

### Ensuring readability

- Line height is the space between lines and is tied to type size; Material's tokens are optimised for intended size and use.
- Larger type (title, headline, display): line height ratio 1.2 times the size.
- Smaller body copy (body, label): ratio around 1.5. Too tight undermines flow; too loose and lines don't feel cohesive.
- Tabular numbers: use tabular (monospaced) figures, not proportional, in tables and where values change often, such as clocks; keeps values optically aligned for scanning and prevents layout shift. Figure: 1. Proportional numbers, 2. Monospaced tabular numbers; a clock in tabular figures.

### Using Material Symbols with typography

Aligning type with Material Symbols improves cohesion; detail on the Icons: Applying icons tab.

### Accessibility: Color & contrast

- Choose enough contrast between text and background; contrast ratio quantifies the perceived lightness difference.
- Two levels: 3:1 for large text; 4.5:1 for small text.
- Default text colour is **on surface**; **on surface variant** is a strong alternative.
- Hyperlinked text on a surface uses **primary**; **tertiary** can make links less prominent.
- Hyperlinked text must also be underlined.

## Where Apple's guidance differs

- Contrast: Material gives 3:1 large and 4.5:1 small without a size threshold. Apple's note (apple-foundations/accessibility.md#accessibility-07) sets the threshold for the web: 4.5:1 below 24 px (below 18.66 px bold), 3:1 at or above, and 3:1 for icons. Follow Apple's thresholds.
- Line height: Material's 1.5 for all body and label text is looser than Apple's macOS styles (13/16, about 1.23; apple-foundations/typography.md#typography-26), and Apple bans tight leading only for three or more lines (#typography-15). Follow Apple for interface text (body and label); use about 1.5 only for the reading style.
- Expressive faces for display and headline: Apple asks to minimise faces (#typography-06). Follow Apple: no extra expressive faces; Big Shoulders Display is the only display face.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| typography-applying-type-01 | Organise styles into named roles that build a clear page hierarchy. | adapt | The system's ten text-style roles, documented on text-styles with heading order. | text-styles |
| typography-applying-type-02 | Reserve display styles for short, important text or numerals. | adapt | figure role (Big Shoulders Display) only for metrics and key numbers; display role for rare large headings. | text-styles, dashboard |
| typography-applying-type-03 | Use a more expressive face for display text. | adapt | Big Shoulders Display is the one expressive face, for figures. Apple differs (apple-foundations/typography.md#typography-06): follow Apple: no further faces. | typography |
| typography-applying-type-04 | Set the optical size to match usage when available. | adapt | Archivo has no optical-size axis (apple-foundations/typography.md#typography-10); size tuning comes from weight, width and letter-spacing per style. | typography |
| typography-applying-type-05 | Headlines for short, high-emphasis text marking primary regions. | adapt | page title and display roles mark the page and its main regions. | text-styles, page-header |
| typography-applying-type-06 | Keep expressive headlines readable through line height and letter spacing. | adopt | Width 112 headings get their own letter-spacing token. | text-styles |
| typography-applying-type-07 | Titles for medium-emphasis short text that divides secondary regions. | adapt | section and subsection roles head sections and panels. | text-styles, panel, card |
| typography-applying-type-08 | Use caution with expressive faces in titles. | adopt | Section and subsection always Archivo. | text-styles |
| typography-applying-type-09 | Body styles for longer passages, in a face readable at small sizes. | adapt | body (14 px) for interface text; reading (16 px, `--measure`) for long passages. | text-styles, reading-page |
| typography-applying-type-10 | Avoid expressive or decorative fonts for body text. | adopt | Body and reading are Archivo width 100. | typography |
| typography-applying-type-11 | Label styles for text inside components and very small text like captions; buttons use the large label. | adapt | label role (13 px, 500) for buttons, tabs, fields, menu items; caption role (12 px) for captions and timestamps. | text-styles, button |
| typography-applying-type-12 | Labels must read quickly at small sizes. | adopt | Labels never below 12 px; sentence case; no tracked all caps. | text-styles |
| typography-applying-type-13 | On the web, typeset with line height as the bounding box, padding and container measurements. | adopt | Components set padding and line-height tokens; no baseline nudges. | typography, interaction |
| typography-applying-type-14 | Text centres vertically in its box by half-leading; position comes from box and font metrics. | adopt | Control heights = padding + line height; `text-box-trim` may be used for exact cap alignment. | typography |
| typography-applying-type-15 | Specify distances from fixed reference points such as the container edge, automated in CSS. | adapt | Spacing from container edges uses `--s1..--s8` tokens set by layout items. | spacing, layout |
| typography-applying-type-16 | Measure box height, centre with equal padding, then derive spacing (three steps). | adopt | | typography |
| typography-applying-type-17 | Use baseline distances for Android or tool-agnostic specs. | leave | outside the desktop-only scope: Android baseline specs; the web uses bounding boxes. | - |
| typography-applying-type-18 | Line height about 1.2 times size for title, headline and display. | adopt | Heading roles line height 1.2 (display 32/40 rounded to the 4 px grid). | text-styles |
| typography-applying-type-19 | Line height about 1.5 times size for body and label. | adapt | Apple differs (apple-foundations/typography.md#typography-26): follow Apple: interface body and label about 1.3 (14/18, 13/16); reading 16/24 (1.5); never tight leading on 3+ lines (#typography-15). | text-styles |
| typography-applying-type-20 | Avoid line heights too tight (breaks flow) or too loose (lines lose cohesion). | adopt | | text-styles |
| typography-applying-type-21 | Use tabular figures in tables and changing values such as clocks. | adopt | `font-variant-numeric: tabular-nums` on table cells, timers, figures and progress values. | typography, data-table, chart |
| typography-applying-type-22 | Tabular numbers keep values optically aligned and prevent layout shift. | adopt | Number columns right-aligned with tabular figures. | data-table |
| typography-applying-type-23 | Align icons with type for cohesion. | adopt | See icons-applying-icons. | icons |
| typography-applying-type-24 | Text meets sufficient contrast with its background. | adopt | | colour, accessibility |
| typography-applying-type-25 | 3:1 for large text, 4.5:1 for small text. | adapt | Apple differs (apple-foundations/accessibility.md#accessibility-07): follow Apple: 4.5:1 below 24 px (18.66 px bold), 3:1 at or above; `--text` and `--text-muted` on every surface meet 4.5:1. | colour, accessibility |
| typography-applying-type-26 | Default text colour is on-surface; on-surface-variant a strong alternative. | adapt | `--text` default; `--text-muted` secondary; `--text-faint` only where 4.5:1 is not required (never body). | colour |
| typography-applying-type-27 | Links use the primary colour; tertiary for less prominent links. | adapt | Link text in `--text` with the magenta accent underline (the accent's link-line use); no second link colour. | link, colour |
| typography-applying-type-28 | Hyperlinked text must be underlined. | adopt | | link |
