---
session_id:
  - 8b1b4119-96e8-4c6d-989b-1c1f73b71d56
---
# Reading page: reference note

Guide page: `reading-page` (templates). A reading page holds text people read from top to bottom (a guide, a lesson, a session's write-up): one column of reading text at the reading measure, with figures and callouts in its flow, framed by the top bar, nav bar and page header.

## Sources read

| Source | Page | URL |
|---|---|---|
| Apple | Layout | https://developer.apple.com/design/human-interface-guidelines/layout |
| Apple | Typography | https://developer.apple.com/design/human-interface-guidelines/typography |
| Apple | Text views | https://developer.apple.com/design/human-interface-guidelines/text-views |
| Apple | Scroll views | https://developer.apple.com/design/human-interface-guidelines/scroll-views |
| Apple | Writing | https://developer.apple.com/design/human-interface-guidelines/writing |
| Apple | Images | https://developer.apple.com/design/human-interface-guidelines/images |
| Apple | Web views | https://developer.apple.com/design/human-interface-guidelines/web-views |
| Apple | Offering help | https://developer.apple.com/design/human-interface-guidelines/offering-help |
| Apple | Designing for macOS | https://developer.apple.com/design/human-interface-guidelines/designing-for-macos |
| Material 3 | Typography: overview | https://m3.material.io/styles/typography/overview |
| Material 3 | Typography: applying type | https://m3.material.io/styles/typography/applying-type |
| Material 3 | Layout overview: overview | https://m3.material.io/foundations/layout/layout-overview/overview |
| Material 3 | Layout overview: parts of layout | https://m3.material.io/foundations/layout/layout-overview/parts-of-layout |
| Material 3 | Canonical examples: overview | https://m3.material.io/foundations/layout/canonical-examples/overview |
| Material 3 | Canonical examples: supporting pane | https://m3.material.io/foundations/layout/canonical-examples/supporting-pane |
| Material 3 | Canonical examples: feed | https://m3.material.io/foundations/layout/canonical-examples/feed |
| Material 3 | Grids and spacing: grids | https://m3.material.io/foundations/layout/grids-spacing/grids |
| Material 3 | Grids and spacing: spacing | https://m3.material.io/foundations/layout/grids-spacing/spacing |
| Material 3 | Scaffold: panes | https://m3.material.io/foundations/layout/scaffold/panes |
| Material 3 | Content design: alt text | https://m3.material.io/foundations/content-design/alt-text |

Neither source has a "reading page" or "article" template as such. The practices below are what each page says about a page made for reading. Fuller notes on several of these pages for their own topics are in `reference/apple-foundations/` (layout.md, typography.md, writing.md, images.md, offering-help.md); this note keeps what bears on a reading page.

## Apple

### Layout (https://developer.apple.com/design/human-interface-guidelines/layout)

Visual hierarchy:
- **Order content by relative importance.** People read in reading order, top to bottom and leading to trailing, so the most important items go near the top and leading side. Prefer standard components that adapt to right-to-left reading order.
- **Align elements to make them easier to scan, and use indentation to convey hierarchy.** Alignment helps people track content while scrolling or moving their eyes; aligned items read as related, indented items as subordinate to the item before them.
- **Group related items** with negative space, container shapes or separator lines.
- **Use progressive disclosure to make layouts cleaner.** Too much content and too many choices make information hard to find; disclosure triangles, menus or nested views reduce what shows at first; scrollable sections showcase further content (media and books).
- **Differentiate controls from content.** Liquid Glass and a scroll edge effect lift controls above content rather than a solid or semi-opaque background beneath them. Full-screen background content extends under sidebars and toolbars; a background extension effect mirrors and blurs an image under adjacent components.

Adaptability:
- Apps adapt to display sizes, orientation, window sizes, multitasking, text-size changes and locale (direction, date and number formats, text length).
- **Design a layout that adapts gracefully and consistently** when a window is resized or a display is added; respect system safe areas, margins and guides.
- **Be prepared for text-size changes.** Layouts must accommodate larger text: adjacent views stack, rows grow so text is not cropped or overlapping, single-line rows become multi-line.
- **Preview on multiple sizes, localizations and text sizes**, testing the largest and smallest layouts first for clipping.
- **Scale background artwork** to fill rather than change its aspect ratio.
- Size classes (iOS, iPadOS): compact or regular in each dimension. **Determine layout from size classes, not device or orientation. Consider all combinations. Keep functionality the same as size changes**; only the amount visible may change (tab bar to sidebar on larger spaces). Keep the layout familiar when resizing.

Guides and safe areas: a layout guide is a rectangle for positioning, aligning and spacing content; the system has guides that apply standard margins and **restrict the width of text for optimal readability**. A safe area is the part of the window not covered by bars or hardware.

macOS:
- **Avoid placing controls or critical information at the bottom of a window**: people often move windows so the bottom edge is below the screen.
- **Avoid displaying content behind the camera housing** at the top edge of the window.

Other platforms: tvOS covers the 60 pt top/bottom and 80 pt side safe area, padding between focusable items and two- to nine-column grids (40 pt horizontal, 100 pt minimum vertical spacing), titled rows, consistent spacing, symmetrical partly hidden content. visionOS covers resizing (keep content horizontally centred at very large sizes; minimum and maximum sizes not used to stop resizing), sparing 3D, supplemental content in an adjacent window, 60 pt between button centres. watchOS covers at most two or three controls side by side and autorotation. iOS and iPadOS: none.

### Typography (https://developer.apple.com/design/human-interface-guidelines/typography)

Ensuring legibility:
- **Use font sizes that most people can read easily.** Default and minimum sizes: macOS 13 pt default, 10 pt minimum (iOS/iPadOS 17/11, tvOS 29/23, visionOS 17/12, watchOS 16/12). A thin custom font needs larger than the recommended sizes.
- **Test legibility in different contexts**; if text is hard to read, use a larger size, more contrast or a face designed for legibility. Figure pair: game text too small and without backgrounds (wrong) beside text at least the minimum size on shaded backgrounds (right).
- **In general, avoid light font weights**: prefer Regular, Medium, Semibold or Bold; avoid Ultralight, Thin and Light, especially at small sizes.

Conveying hierarchy:
- **Adjust weight, size and colour to emphasise important information and show hierarchy**, and keep the relative hierarchy when people change text size.
- **Minimize the number of typefaces**: too many obscure hierarchy, hinder readability and look inconsistent.
- **Prioritize important content when responding to text-size changes**: people enlarge text to read content, not tab titles.

System fonts: SF (sans, with Mono and rounded variants) and New York (serif) in variable format with dynamic optical sizes; weights Ultralight to Black; SF widths Condensed to Expanded; SF Symbols match text weights. A text style is a weight, size and leading per text size; the **body** style "supports a comfortable reading experience over multiple lines of text", the **headline** style distinguishes a heading from surrounding content; together they form a hierarchy and scale with the system text size.
- **Consider using the built-in text styles** for a consistent hierarchy.
- **Modify the built-in text styles if necessary.** Symbolic traits: bold adds a level of hierarchy. **Loose leading** (more space between lines) helps people keep their place moving from line to line in wide columns or long passages; **tight leading** fits text in height-constrained areas such as list rows; **with three or more lines, avoid tight leading** even where height is limited.
- **If necessary, adjust tracking in mockups**; the system adjusts tracking per point size (tracking tables below).

Custom fonts: **make sure custom fonts are legible** at the recommended minimum sizes; **implement accessibility features** (Dynamic Type where available, Bold Text).

Dynamic Type (iOS, iPadOS, tvOS, visionOS, watchOS only; **macOS doesn't support Dynamic Type**). What bears on a desktop reading page, where the browser's zoom and text size play the same role:
- **Make sure the layout adapts to all font sizes** and stays readable.
- **Increase the size of meaningful icons as font size increases.**
- **Keep text truncation to a minimum as font size increases**; avoid truncating text in scrollable regions unless people can open the rest.
- **Consider adjusting your layout at large font sizes**: stack text above secondary items; **multicolumn text is less readable at large sizes, so reduce the number of columns** as text grows.
- **Maintain a consistent information hierarchy regardless of font size**: keep primary elements toward the top.

macOS: SF Pro is the system font; NY only for Mac Catalyst; no Dynamic Type. **Use dynamic system font variants to match standard controls**: control content, label, menu, menu bar, message, palette, title bar, tool tips, document text (user font), monospaced document text (user fixed pitch), bold system and system font.

Specifications: emphasised weights (medium, semibold, bold, heavy) per style. macOS built-in text styles (size/line height, points): Large Title 26/32, Title 1 22/26, Title 2 17/22, Title 3 15/20, Headline Bold 13/16, **Body 13/16**, Callout 12/15, Subheadline 11/14, Footnote 10/13, Caption 1 10/13, Caption 2 Medium 10/13. iOS default (Large) body is 17/22. The page also gives iOS/iPadOS Dynamic Type tables (xSmall to xxxLarge, AX1 to AX5), tvOS and watchOS tables, and tracking tables for SF Pro, SF Pro Rounded, New York, macOS (13 pt −6/1000 em, 17 pt −26/1000 em, 12 pt 0, larger sizes positive from 24 pt) and watchOS.

Other platforms: visionOS covers bolder body and title styles, Extra Large Titles for editorial layouts, preferring 2D text, scaling, maximum contrast, bold text off a background, billboarding. watchOS covers SF Compact. iOS and tvOS name their system fonts.

### Text views (https://developer.apple.com/design/human-interface-guidelines/text-views)

A text view displays multiline, styled text, optionally editable; any height, scrolls when content overflows; leading-aligned in the label colour by default.
- **Use a text view for text that's long, editable or in a special format**; a label or text field for small amounts.
- **Keep text legible.** Multiple fonts, colours and alignments may be used, but readability comes first; support text-size changes and test with accessibility options such as bold text.
- **Make useful text selectable**: error messages, serial numbers, IP addresses can be selected and copied.

Platforms: none for macOS, visionOS, watchOS; iOS covers the keyboard type; tvOS uses text fields for editable text.

### Scroll views (https://developer.apple.com/design/human-interface-guidelines/scroll-views)

A scroll view shows content larger than its bounds; it has no appearance itself but shows a translucent scroll indicator that shows whether the visible content is near the beginning, middle or end.
- **Support default scrolling gestures and keyboard shortcuts**; custom scrolling keeps the elastic behaviour people expect.
- **Make it apparent when content is scrollable**, for example by showing partial content at the edge of the view.
- **Avoid putting a scroll view inside another with the same orientation**; horizontal inside vertical is fine.
- **Consider page-by-page scrolling** where it suits the content; a page is usually the view's height, minus an overlap unit such as a line of text to keep context.
- **In some cases, scroll automatically to help people find their place**: bring a found search match into view; scroll back to the insertion point when typing starts; follow the pointer past the edge during selection; bring a selection into view before acting on it. **Scroll only as much as necessary** to keep context.
- **If you support zoom, set sensible minimum and maximum scales.**

Scroll edge effects (iOS, iPadOS, macOS): a visual separation between floating bars and the content scrolling under them. **Prefer the automatic style** (more opaque for busy toolbars and pinned table headers); test the soft style. **Use one only when content scrolls behind floating interface elements**; it is not decorative. **One per view**; in split views keep each pane's effect the same height.

macOS: the indicator is a scroll bar. **Use small or mini scroll bars in a panel if space is tight**, with every control in that panel the same size.

Other platforms: iOS covers page controls with paged scroll views (no scroll indicator on the same axis). tvOS scrolls to the focused item. visionOS covers the fixed-size indicator and jog bar, margins for the indicator, and Look to Scroll: **support it for reading or browsing views**, not for secondary content or dense lists, consistently across similar views, with full-width or full-height scroll areas and no parallax. watchOS covers vertical scrolling with the Digital Crown and paged tab views.

### Writing (https://developer.apple.com/design/human-interface-guidelines/writing)

Getting started: **determine the app's voice** and keep a list of common terms; **match tone to the context**; **be clear**, cut words that need not be there, read aloud when in doubt; **write for everyone** in plain language, without jargon or gendered terms, with accessibility and localization in mind.

Best practices:
- **Consider each screen's purpose**: put the most important information first, format text to be easy to read, and break more than one idea into separate screens with a clear flow.
- **Be action oriented**: labels for buttons and links are usually verbs; **for links avoid "Click here"** in favour of descriptive words such as "Learn more about UX Writing", which matters most for screen-reader users.
- **Build language patterns** and reuse them.
- **Adopt capitalization rules and apply them consistently**: one style per element type (for example sentence case for all headlines).
- **Give clear guidance and consistent language through multi-step processes.**
- **Use possessive pronouns sparingly**; avoid "we".
- **Write for how people use each device** (click on a Mac, tap on touch).
- **Provide clear next steps on any blank screens.**
- **Write clear error messages**, near the problem, without blame, saying how to fix it.
- **Choose the right delivery method** by urgency and importance.
- **Keep settings labels clear**; link straight to a setting rather than describe where it is.
- **Show hints in text fields.**

No platform considerations.

### Images (https://developer.apple.com/design/human-interface-guidelines/images)

- Resolution: a point is an abstract unit; scale factor @1x, @2x, @3x. **Provide high-resolution assets for every bitmap** (macOS @1x and @2x). **Design at the lowest resolution and scale up**, with vector control points on whole values.
- Formats: de-interlaced PNG for bitmaps; 8-bit palette PNG where 24-bit is not needed; JPEG (optimised) or HEIC for photos; stereo HEIC for spatial photos; PDF or SVG for flat icons and artwork that must scale.
- **Include a colour profile with each image. Always test images on real devices**: an image can look pixelated, stretched or compressed.

Platforms: none for macOS. tvOS covers layered images and parallax (text in the foreground layer, opaque background, safe zone). visionOS covers vector art, raster resolution, spatial photos and scenes (shown in standalone views, generous spacing when inline, feathered glass behind text). watchOS covers transparency and autoscaling PDFs.

### Web views (https://developer.apple.com/design/human-interface-guidelines/web-views)

A web view shows rich web content inside an app (Mail shows HTML messages in one).
- **Support forward and back navigation when appropriate**, with controls, when people are likely to visit several pages.
- **Avoid using a web view to build a web browser.**

Not supported on tvOS or watchOS; no other considerations.

### Offering help (https://developer.apple.com/design/human-interface-guidelines/offering-help)

- **Let the app's tasks inform the help people need**: an inline view for a one- or two-step task, a tutorial for complex multistep goals. Relate help to what people are doing now, and **make help easy to dismiss or avoid**.
- **Use relevant and consistent language and images in help content**, matched to the current input and platform terms (click on a Mac).
- **Make all help content inclusive.**
- **Don't bloat help by explaining how standard components work**; describe what the element does in this app. For a unique control, orient people quickly, preferring a figure or animation to a long description.

Tips: a small transient view about one feature. **Use the right type**: a popover tip preserves the content flow; an inline tip keeps surrounding information visible; annotation-style points at an element, hint-style relates to no element. **Use tips for simple features** (more than three actions is too much). **Make tips short and actionable**, one or two sentences, never promotional. **Define eligibility rules** and a display frequency (for example once every 24 hours). **Include a feature's image or symbol, filled**: figure pair, unfilled star (wrong) beside filled star (right); **don't repeat the image** the tip points at: figure pair, tip with a star pointing at a star (wrong) beside a text-only tip (right). **Use buttons to direct people to settings or further information.**

macOS, visionOS tooltips (help tags): appear on pointer hover. **Describe only the control people point at. Explain the action, starting with a verb. Avoid repeating the control's name. Be brief**: 60 to 75 characters at most. **Use sentence case**; omit end punctuation on full sentences unless the app's style needs it. **Consider context-sensitive tooltips** per state. Figure: Finder's Back button with the tooltip "See folders you viewed previously".

### Designing for macOS (https://developer.apple.com/design/human-interface-guidelines/designing-for-macos)

Characteristics: a large high-resolution display, often more than one; used stationary at a desk; keyboard and pointer first, touch for brief interactions; sessions from minutes to hours of deep concentration, with several apps open.

Best practices:
- **Use large displays to present more content in fewer nested levels and with less modality, at a comfortable information density** that doesn't make people strain.
- **Let people resize, hide, show and move windows**, and support full screen for a distraction-free context.
- **Use the menu bar** for all commands.
- **Handle keyboard shortcuts** for keyboard-only work.
- **Support high-precision pointer input.**
- **Support standard trackpad and touch gestures** with larger touch targets, keeping control size and density unchanged for pointer use.
- **Allow personalization** of toolbars, windows, colours and fonts.

## Material 3

### Typography: overview (https://m3.material.io/styles/typography/overview)

Layout: key points, hero figure, availability table, updates, M3 Expressive update, previous updates.
- The type scale has 30 styles: 15 baseline and 15 emphasized. Variable fonts give control in editorial treatments. Tokens define font, line height, size, tracking and weight.
- Line height can adapt to language script height (small, medium, large, extra large).
- Emphasized styles add expression to highlighted moments; tokens name size roles (small, medium, large) so styles adapt to device or context.
- Five roles: display, headline, title, body, label; the names describe use.

### Typography: applying type (https://m3.material.io/styles/typography/applying-type)

Layout: sections Applying type, Roles (one per role with example figures), Typesetting (diagrams and Do figures), Ensuring readability (ratio figures), Material Symbols (empty), Accessibility (contrast figures).
- Five roles, three sizes each (large, medium, small), to create clear page hierarchy.
- **Display**: the largest text, for short important text or numerals, best on large screens; an expressive face may be used; set the optical size.
- **Headline**: short, high-emphasis text; good for **marking primary passages of text** or important regions; expressive faces need suitable line height and letter spacing.
- **Title**: smaller than headline, medium emphasis, relatively short; **divides secondary passages of text** or regions; caution with expressive faces.
- **Body**: **longer passages of text**; use faces made for body text, readable small and in long passages; **avoid expressive or decorative fonts** for body text. Figures: body text through an article; through a setup flow.
- **Label**: small utilitarian styles for text in components and very small text in the body, **such as captions**; buttons use label large.
- Typesetting: on the web the line height equals the bounding box height and text is centred in it (half-leading). Padding is the space between the bounding box and other elements. Specify distances from fixed reference points such as the container edge. Do: use line height, padding and container measurements on the web. Baseline method is for Android.
- **Line height**: tied to type size. **About 1.2 × the size for larger styles** (title, headline, display); **about 1.5 × for body and label**. Too tight undermines the flow of the text; too loose and lines don't feel cohesive.
- **Tabular numbers** in tables and changing values (clocks), to keep values aligned and stop layout shifts.
- Accessibility: contrast **3:1 for large text, 4.5:1 for small text**. Default text colour is on surface, on surface variant the alternative. **Links on a surface use the primary colour (tertiary for less prominence) and must be underlined.** Figure: an underlined primary-colour link in a paragraph.

### Layout overview: overview (https://m3.material.io/foundations/layout/layout-overview/overview)

Layout: key points, numbered anatomy figure (1 column, 2 fold, 3 margin, 4 bar, 5 drag handle, 6 pane, 7 rail), availability table, what's new, glossary.
- Layout organises all elements, signals hierarchy and draws attention to key actions; adapt to compact, medium, expanded, large and extra-large breakpoints; start from a canonical layout; design for both reading directions; apply consistent arrangement, sizing and spacing.
- Terms: column (one or more vertical blocks of content within a pane), gap, margin (edge of the screen to its elements), pane, bars (frame the page), rails, rulers (global alignment lines), scaffold, breakpoints.

### Layout overview: parts of layout (https://m3.material.io/foundations/layout/layout-overview/parts-of-layout)

Layout: figure-led sections Parts of layout, Grids, Layout scaffold (Bars, Rails, Panes, Containment, Drag handles).
- On desktop windows are resized and moved; layouts adapt.
- The grid organises components and content: group related information in columns, apply spacing consistently, create focal points, align bars, rails and panes.
- **Bars frame the main content**, hold an app bar or navigation bar and may span several panes; app bars give a description of the screen and one or two essential actions.
- Rails surround panes and hold navigation rails, toolbars and primary controls.
- **All content must be in a pane**; a layout has 1 to 3 panes that adapt to breakpoint and reading direction.
- Containment: panes may blend with the background (implicit grouping) or use colour or outlines (explicit grouping).
- Drag handles resize flexible panes and collapse fixed ones. Rulers keep margins and placement consistent across a product.

### Canonical examples: overview (https://m3.material.io/foundations/layout/canonical-examples/overview)

Layout: intro figure, availability table, one section and figure per example, advanced layouts.
- Three canonical layouts: feed, list-detail and supporting pane, each for compact, medium and expanded.
- Supporting pane: a primary area with the main content, **about two thirds of the window**, and a secondary area for supporting content. Figure: course details with "Lessons in this course" beside them.
- Layering (levitate) floats a pane above content for a focused task.

### Canonical examples: supporting pane (https://m3.material.io/foundations/layout/canonical-examples/supporting-pane)

Layout: usage, dividing space (table), across breakpoints, each with a figure.
- Primary area holds the main content and most of the space; secondary holds supporting content. Use cases: productivity, **document editing and commenting**, content browsing.
- **Use it only when the secondary content is meaningful only in relation to the primary content**; for parent-child content use list-detail.
- Placement: below the focus pane, flexible width, at compact and medium; **leading or trailing, fixed 360 dp, at expanded**.

### Canonical examples: feed (https://m3.material.io/foundations/layout/canonical-examples/feed)

Layout: usage, dividing space, across breakpoints, each with figures.
- A feed arranges cards in a grid for browsing (news, photos, social). Items reflow when space changes; order follows position; columns increase at expanded sizes. It is the layout for browsing many items, not for reading one text; the reading page does not use it.

### Grids and spacing: grids (https://m3.material.io/foundations/layout/grids-spacing/grids)

Layout: key points, How to use grids (columns, bars and rails, panes), Rulers and alignment with a numbered ruler figure (1 margin, 2 bar or safety, 3 title, 4 to 7 content 1 to 4, 8 bar or safety, 9 rail).
- Column count, width and spacing change with breakpoint.
- Place bars and rails, the regions nearest the window's edges, first; then fill the main region with panes.
- **Title ruler** aligns the screen's title with the app bar's text and icons. **Content rulers** align key content: the first emphasises major blocks such as headlines and hero images; secondary rulers mark where supplementary text or actions begin. Realigning content to a ruler creates hierarchy and rhythm.
- Margin rulers can be narrower or wider to add or remove negative space; media may run full width while components keep wider margins.

### Grids and spacing: spacing (https://m3.material.io/foundations/layout/grids-spacing/spacing)

Layout: key points and sections with one figure each.
- Spacing groups content, directs attention and sets personality; denser feels focused, more spacious feels calm; **desktop layouts can use more generous spacing than mobile**.
- **A caption placed under an image creates an implicit group.** Explicit grouping uses outlines, dividers or shadows and can signal interactivity; implicit grouping uses proximity and open space.
- **Rhythm**: consistent spacing between related elements makes them easy to follow. **Similarity**: similar elements share spacing and sizing; leading elements always align. **Proximity**: place things near what they affect. **Continuity**: related elements in one container, row or column.
- **Focal points** in consistent places across pages; **negative space** frames important content and gives emphasis.

### Scaffold: panes (https://m3.material.io/foundations/layout/scaffold/panes)

Layout: table of pane totals, figures with numbered parts, sections on single, two and three panes, resizing, display modes, adaptation, spatial panels, accessibility.
- Pane totals: expanded and large 2 recommended, 1 allowed; extra-large 2 (1 or 3). Panes are fixed or flexible; **every layout needs at least one flexible pane**; panes are permanent or temporary.
- **Single-pane layouts use one flexible pane** that fills the width; allowed at any breakpoint.
- Two-pane: split (50/50) or fixed-and-flexible; the fixed pane is often temporary. Three panes only at extra-large; never more than three. Fixed panes 412 dp; side sheets at most 400 dp.
- Resizing by drag handle; snap widths 360 dp, 412 dp, centred split. Persistent resizing remembers width; temporary resizing (supporting pane) returns to the default on reopen.
- Display modes: co-planar, floating, docked. Adapt by show and hide, levitate (scrim optional on large screens) or reflow.
- Accessibility: **focus order matches the visual arrangement of the panes**; modal floating panes take focus and return it to the trigger; non-modal ones sit in the logical reading order.

### Content design: alt text (https://m3.material.io/foundations/content-design/alt-text)

Layout: sections with do, don't and caution figure pairs, each with the alt text written under it.
- Alt text is off-screen text read by screen readers, and shown when an image fails to load. Do: "Two large and two small tin mugs." Don't: a generated file name ("jpg - 0223939-330").
- **If removing the image loses no information, it is decorative**: no alt text, no caption, `alt=""`.
- **Describe meaning and context, not details.** Do: the item for sale. Don't: every object in the scene.
- **Keep it short: 140 characters at most**, since some screen readers cut longer text.
- **Don't start with "image of"**: the screen reader already says "image".
- **Context matters**: take word choices from adjacent text (body, captions, headings). **Don't repeat the caption in the alt text.** Use the same words as the caption ("antique" in both, not "antique" and "vintage"). **The same image takes different alt text in different places.**
- **Alt text is subjective**: it supports the context and caption. Don't ignore the caption or add details irrelevant to the context.
- **Captions should benefit all readers**: support the image rather than duplicate it; a good caption makes alt text easier. Do: caption "Pigeons have a distinct silhouette", alt "Flying pigeons". Don't: the same text in both.
- **Name the image type only when it helps** (chart, infographic, map, graph, screenshot, headshot, diagram). Caution figure: "Map of Denver Rd. Park and surrounding area."
- **Charts and graphs**: state the core purpose; link to the data; give key takeaways, not every point; formula "Summary of [data type] + [reason for showing the chart]". Do: a summary with peak values. Don't: a list of data points. Editorial charts: the main takeaway and its metrics. Analysis charts: the general structure and a link to explore; don't summarise them falsely. Prefer interactive charts for complex ones.
- **Video and motion**: informative motion needs alt text summarising the action, like a title; long-form video uses video description instead. Don't describe every step of the motion.

## Where they agree

- Text is read top to bottom; the most important content goes first and the hierarchy holds at every text size.
- Long passages need a body style made for reading, never a decorative face, and a looser line height than short text.
- Headings mark passages by level: a larger style for primary passages, a smaller one for secondary.
- The width of a text line is limited for readability (Apple's readable-width layout guide; Material's single flexible pane with content rulers and margins).
- One text column at a time is easier to read than several, especially when text is large.
- A caption sits with its figure and is grouped with it by proximity.
- Spacing and alignment show what belongs together; consistent rhythm helps the eye.
- A reading surface scrolls as a whole, with standard scrolling and keyboard behaviour.
- Links in text say where they go, not "click here", and are recognisable without colour alone (Material: underlined).
- Images that carry meaning need a text alternative; decorative ones need none.

## Where they differ

- Line height. Apple: loose leading for wide columns and long passages, never tight leading at three or more lines, with exact leading per text style (macOS body 13/16). Material: ratios, about 1.5 × for body, 1.2 × for headings. This system follows Apple's rule (loose leading for the reading style) and takes the value from `text-styles`.
- Side content. Apple: no supporting pane; keep the reading view focused and offer full screen for distraction-free reading. Material: a supporting pane of about one third (360 dp fixed at expanded) beside the primary content for document commenting and similar. This system follows Apple: side pane off.
- Text size. Apple: macOS has no Dynamic Type; legibility comes from defaults (13 pt body, 10 pt minimum). Material: size tokens per role. This system follows Apple: sizes come from `typography` and `text-styles`, and the page must survive browser zoom.
- Scroll edge separation. Apple: a scroll edge effect under floating bars. Material: none on these pages. This system follows Apple's reason (bars stay distinct from scrolling content) through the shell's fixed regions.
- Help. Apple: tips, tooltips and help articles by task size. Material: nothing on these pages. This system follows Apple.

## Source rules, word for word

Every rule on the source pages this note carries, in the source's own words: each Apple paragraph that opens with a bold rule, and each Material do, don't and caution caption. After each, the rows of the "For this system" table that decide it. `check.py --live` reads the pages again and fails a rule that is missing here or has no row.

### Typography (https://developer.apple.com/design/human-interface-guidelines/typography)

Ensuring legibility:

- **Use font sizes that most people can read easily.** → 14
- **Test legibility in different contexts.** → 92
- **In general, avoid light font weights.** → 15

Conveying hierarchy:

- **Adjust font weight, size, and color as needed to emphasize important information and help people visualize hierarchy.** → 19
- **Minimize the number of typefaces you use, even in a highly customized interface.** → 23
- **Prioritize important content when responding to text-size changes.** → 03

Using system fonts:

- **San Francisco (SF)** → 13
- **New York (NY)** → 13
- **Consider using the built-in text styles.** → 12
- **Modify the built-in text styles if necessary.** → 93
- **If necessary, adjust tracking in interface mockups.** → 93

Using custom fonts:

- **Make sure custom fonts are legible.** → 13
- **Implement accessibility features for custom fonts.** → 94

Supporting Dynamic Type:

- **Make sure your app’s layout adapts to all font sizes.** → 31
- **Increase the size of meaningful interface icons as font size increases.** → 32
- **Keep text truncation to a minimum as font size increases.** → 30
- **Consider adjusting your layout at large font sizes.** → 31
- **Maintain a consistent information hierarchy regardless of the current font size.** → 03

Platform considerations > macOS:

- **When necessary, use dynamic system font variants to match the text in standard controls.** → 95

Platform considerations > visionOS:

- **In general, prefer 2D text.** → 90
- **Make sure text looks good and remains legible when people scale it.** → 90
- **Maximize the contrast between text and the background of its container.** → 90
- **If you need to display text that’s not on a background, consider making it bold to improve legibility.** → 90
- **Keep text facing people as much as possible.** → 90

### Text views (https://developer.apple.com/design/human-interface-guidelines/text-views)

Best practices:

- **Use a text view when you need to display text that’s long, editable, or in a special format.** → 01
- **Keep text legible.** → 14, 28
- **Make useful text selectable.** → 33

Platform considerations > iOS, iPadOS:

- **Show the appropriate keyboard type.** → 91

### Scroll views (https://developer.apple.com/design/human-interface-guidelines/scroll-views)

Best practices:

- **Support default scrolling gestures and keyboard shortcuts.** → 65
- **Make it apparent when content is scrollable.** → 66
- **Avoid putting a scroll view inside another scroll view with the same orientation.** → 63, 64
- **Consider supporting page-by-page scrolling if it makes sense for your content.** → 87
- **In some cases, scroll automatically to help people find their place.** → 68
- **If you support zoom, set appropriate maximum and minimum scale values.** → 96

Scroll edge effects:

- **Prefer the automatic scroll edge effect style.** → 67
- **Only use a scroll edge effect when a scroll view is behind floating interface elements.** → 67
- **Apply one scroll edge effect per view.** → 67

Platform considerations > iOS, iPadOS:

- **Consider showing a page control when a scroll view is in page-by-page mode.** → 91

Platform considerations > macOS:

- **If necessary, use small or mini scroll bars in a panel.** → 89

Platform considerations > visionOS:

- **If necessary, account for the size of the scroll indicator.** → 90
- **Support Look to Scroll for reading or browsing views.** → 90
- **Avoid using Look to Scroll for secondary content.** → 90
- **Maintain consistency across content.** → 90
- **Define clear scroll areas within your app.** → 90
- **If your app uses custom scroll effects or animations, remove them before supporting Look to Scroll.** → 90

Platform considerations > watchOS:

- **Prefer vertically scrolling content.** → 90
- **Use tab views to provide page-by-page scrolling.** → 90
- **When displaying paged content, consider limiting the content of an individual page to a single screen height.** → 90

### Writing (https://developer.apple.com/design/human-interface-guidelines/writing)

Getting started:

- **Determine your app’s voice.** → 97
- **Match your tone to the context.** → 97
- **Be clear.** → 81
- **Write for everyone.** → 56

Best practices:

- **Consider each screen’s purpose** → 01, 02
- **Be action oriented.** → 59
- **Build language patterns.** → 84
- **Adopt capitalization rules that align with your app’s style, then apply them consistently.** → 83
- **Give clear guidance and use consistent language throughout processes with multiple steps.** → 82
- **Use possessive pronouns sparingly.** → 98
- **Write for how people use each device.** → 53
- **Provide clear next steps on any blank screens.** → 99
- **Write clear error messages.** → 100
- **Choose the right delivery method.** → 48, 57
- **Keep settings labels clear and simple.** → 81
- **Show hints in text fields.** → 101

### Web views (https://developer.apple.com/design/human-interface-guidelines/web-views)

Best practices:

- **Support forward and back navigation when appropriate.** → 61
- **Avoid using a web view to build a web browser.** → 62

### Typography: applying type (https://m3.material.io/styles/typography/applying-type)

- Do: Use line-height, padding, and container measurements for setting typography on the web and iOS → 16, 20
- Do: Android screens rely on distance to baselines for spacing → 102

## Page sections

Source page format: Apple's pages are an abstract, then best practices under bold lead sentences, then content-specific sections (text styles, scroll edge effects, tips) and platform considerations, with paired right and wrong figures. Material's foundation pages are single long pages of key points, a numbered anatomy figure (layout: column, margin, bar, pane, rail), sections each led by a figure with a caption, measurement tables (pane widths, placement by breakpoint) and do, don't and caution figures with the example written under them (alt text). The guide page copies Material's figure-led sections in the template order: purpose, a numbered region diagram, choices, behaviour, best practices, and do and don't pairs drawn from the system's classes.

| Guide section | Rows |
|---|---|
| Purpose | 01, 02, 51, 52, 78, 79, 88 |
| Regions | 04-11, 34, 48, 63, 69, 75-77, 85, 86 |
| Choices | 12-17, 21, 22, 77 |
| Behaviour | 03, 08, 09, 30, 31, 33, 61-68, 70-72, 80, 87, 89, 96 |
| Best practices | 02, 04, 05, 13-15, 18-20, 23-29, 32, 34-50, 53-60, 73, 74, 79, 81-84, 92-95, 97-101 |
| Do and don't | 04, 05, 18, 34, 35, 42, 48, 50, 59, 60, 79 |
| Left out | 90, 91, 102 |

### Regions

1. **Top bar**: the product's sections, the current one marked; filled by `top-bar`. Source: Material's bar region (part 4 of the layout overview figure); Apple's toolbar kept distinct from scrolling content.
2. **Nav bar**: the pages of the guide or the list of lessons, with previous and next and the "On this page" list of headings; filled by `nav-bar`. Source: Material's rail region (part 7); Apple's progressive disclosure and back and forward navigation.
3. **Page header**: the page title and its path, no tabs, aligned to the column's start edge; filled by `page-header`. Source: Material's title ruler; Apple's "order content by relative importance".
4. **Reading column**: one column of reading text at the reading measure, with headings by level; filled by `text-styles`. Source: Material's single flexible pane and column (parts 1 and 6); Apple's readable-width layout guide and body text style.
5. **Figures in the flow**: a figure at the column's width with its caption under it, where the text refers to it; filled by `images`. Source: Material's "caption under an image creates an implicit group" and alt text page.
6. **Callouts in the flow**: an inline message for what the reader must not miss; filled by `messages`. Source: Apple's inline tips that keep surrounding information visible.
7. **Space beside the column**: the main area right of the column stays empty; no side pane; region widths from `app-shell`. Source: Material's negative space and margin rulers; supporting pane not used (Apple followed).

### Do and don't

1. **Do:** one text column at the reading measure, a figure in the flow. **Don't:** text running the full width of the main area, lines far past the measure. Source: Apple's readable-width guide and loose leading for wide columns; rows 04, 05.
2. **Do:** the figure right after the paragraph that mentions it, its caption directly under it. **Don't:** figures collected at the end of the text, captions separated from them by a paragraph. Source: Material's implicit caption group; rows 34, 35.
3. **Do:** one callout for the one thing the reader must not miss, an inline message with icon, word and colour. **Don't:** four callouts stacked down the page, each marked only by a coloured left border. Source: Apple's "use tips for simple features" and Dawid's rule; rows 48, 50.
4. **Do:** a section heading, then a subsection heading, in order, more space above each than below. **Don't:** a subsection heading straight under the page title, skipping a level, with equal space above and below. Source: Material's headline for primary passages and title for secondary; Apple's hierarchy; row 18.
5. **Do:** an underlined link whose text names its destination ("Read how fleets start sessions"). **Don't:** a link reading "click here", marked by colour alone. Source: Apple's writing page and Material's underlined hyperlink figure; rows 59, 60.
6. **Caution:** a figure caption "Fleet run with 4 agents" and alt text "Timeline of planner, worker 1 and reviewer in one run" beside the same text in both. Source: Material's "Don't repeat the caption as the alt text" pair; row 42.
7. **Do:** the text column alone in the main area. **Don't:** buttons such as Start session and Delete note in a bar over the column. Source: the page's own best practice; row 79.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| reading-page-01 | Use the reading page for long text read in order: guides, lessons, write-ups | adopt | Purpose section; a list to work through is a tool page, figures at a glance a dashboard | reading-page |
| reading-page-02 | Put the most important content at the top, in reading order | adopt | Page header first, then the text in its order; summary or result before detail | reading-page |
| reading-page-03 | Keep the hierarchy in place at every text size and zoom | adopt | Page title, then section and subsection headings; nothing reorders at larger zoom | text-styles |
| reading-page-04 | Hold the reading text in one column | adopt | One column in the main area; never two text columns side by side | reading-page |
| reading-page-05 | Limit line length to a readable measure | adapt | The column takes the reading measure `--measure` from text-styles; the page names it and restates no value | text-styles |
| reading-page-06 | Place the column consistently in the main area | adapt | The column starts at the main area's content edge, aligned with the page header title (a title ruler); the space to its right stays empty. Region widths from app-shell | app-shell |
| reading-page-07 | Use a single flexible region for the content | adopt | The main area is the one flexible region; the column inside it keeps the measure as the window widens | app-shell |
| reading-page-08 | Keep the layout working as the window is resized | adopt | Narrower windows narrow the main area; the column shrinks below the measure, never scrolls sideways | layout |
| reading-page-09 | Show less, not different function, at smaller sizes | adopt | The nav bar may collapse per app-shell; the text and its order never change | layout |
| reading-page-10 | Keep critical information off the bottom edge of the window | adopt | Nothing fixed at the bottom of a reading page; the end of the text simply scrolls | app-shell |
| reading-page-11 | Keep content clear of the top edge's system area | adopt | The top bar holds the top edge; text starts below the page header | app-shell |
| reading-page-12 | Use the reading text style for long passages | adopt | Choice "Text style: reading" | text-styles |
| reading-page-13 | Use a face made for body text, never decorative, for passages | adopt | Archivo for reading text; the figure face only for figures | typography |
| reading-page-14 | Keep reading text at or above the legible default size | adapt | The reading role's size token from typography and text-styles is larger than body; no smaller text in the column except captions at their own role | typography |
| reading-page-15 | Avoid light weights in text | adopt | Regular for reading text, heavier for headings; no light weights | typography |
| reading-page-16 | Use loose leading for long passages and wide columns | adapt | The reading role's line height token (longer than body) from text-styles; the page restates no value. Material's 1.5 × ratio is not used | text-styles |
| reading-page-17 | Never use tight leading on three or more lines | adopt | Every paragraph takes the reading role's line height | text-styles |
| reading-page-18 | Use headings by level: a larger style for main passages, a smaller one for secondary | adopt | Section and subsection roles, in heading order, never skipping a level | text-styles |
| reading-page-19 | Distinguish a heading from the text around it by size and weight | adopt | Heading roles from text-styles; colour never carries the level | text-styles |
| reading-page-20 | Space headings so each groups with the text it introduces | adapt | More space above a heading than below it, from the spacing scale's between-group and within-group gaps | spacing |
| reading-page-21 | Keep a consistent rhythm between paragraphs, figures and callouts | adopt | Choice "Density: comfortable"; one gap between blocks of the flow from spacing | spacing |
| reading-page-22 | Use generous spacing on a desktop reading page | adopt | Comfortable density, not compact | layout |
| reading-page-23 | Use few typefaces | adopt | Archivo for text, Plex Mono for code in the text; no third face | typography |
| reading-page-24 | Use emphasis sparingly, by weight not colour | adopt | Bold for a key term; the accent is kept for links | typography |
| reading-page-25 | Set code and values in the code style | adopt | Inline code and code blocks use the code role | text-styles |
| reading-page-26 | Use tabular figures where numbers line up | adopt | Tables in the text use tabular figures | typography |
| reading-page-27 | Use the display or figure style only for short important text or numerals | adopt | No display text in the column; a page title uses the page title role | text-styles |
| reading-page-28 | Meet text contrast: 4.5:1 for small text, 3:1 for large | adopt | Text colours from colour roles; captions too | colour |
| reading-page-29 | Use the default text colour for reading text | adopt | Body text colour role; secondary grey only for captions and meta | colour |
| reading-page-30 | Keep the column readable at large zoom without truncation | adopt | Reading text wraps, never truncates or clips | text-styles |
| reading-page-31 | At large text sizes stack secondary items under text and use fewer columns | adopt | Figures and tables in the column already stack; nothing sits beside the text | reading-page |
| reading-page-32 | Enlarge meaningful icons with the text | adopt | Icons in callouts follow the icon size beside their text size | icons |
| reading-page-33 | Make useful text selectable | adopt | All reading text, code and values can be selected and copied; nothing in the column blocks selection | reading-page |
| reading-page-34 | Put figures in the flow where the text refers to them | adopt | Figure follows the paragraph that mentions it, at the column's width | images |
| reading-page-35 | Group a caption with its figure by proximity | adopt | Caption directly under the figure, the within-group gap, caption role | images |
| reading-page-36 | Write captions that help everyone and support, not repeat, the figure | adopt | Caption says what to notice; the images page owns caption rules | images |
| reading-page-37 | Give every meaningful figure alt text | adopt | Alt text on every informative image; owned by images | images |
| reading-page-38 | Mark decorative images with empty alt and no caption | adopt | `alt=""`, no caption | images |
| reading-page-39 | Describe the meaning of the image in context, not every detail | adopt | Owned by images | images |
| reading-page-40 | Keep alt text to 140 characters at most | adopt | Owned by images | images |
| reading-page-41 | Don't start alt text with "image of" | adopt | Owned by images | images |
| reading-page-42 | Don't repeat the caption in alt text; use the caption's words | adopt | Owned by images | images |
| reading-page-43 | Name the image type only when it helps, such as a chart, diagram or screenshot | adopt | Owned by images | images |
| reading-page-44 | Give charts alt text that summarises the takeaway and links to the data | adopt | A chart in a write-up states its point in the alt text and links to its table; owned by chart | chart |
| reading-page-45 | Summarise informative motion in its alt text | adopt | Owned by images | images |
| reading-page-46 | Provide images at high resolution, prefer SVG for drawn artwork | adopt | Screenshots at @2x, diagrams as SVG; owned by images | images |
| reading-page-47 | Keep an image's aspect ratio; scale it rather than stretch it | adopt | Figures scale to the column's width at their own ratio | images |
| reading-page-48 | Use callouts sparingly, for what the reader must not miss | adopt | Best practice "Use callouts sparingly"; inline message from messages | messages |
| reading-page-49 | Make a callout's kind an icon, a word and a colour | adopt | Callouts use the inline message's status look | status-label |
| reading-page-50 | Set a callout apart from the text around it as an explicit group | adapt | An inline message on its own surface with icon, word and colour; never a coloured left border | messages |
| reading-page-51 | Use inline help for a short task and a tutorial or guide for a large one | adopt | A reading page is the place for a guide or lesson; one-step help stays inline on its page | reading-page |
| reading-page-52 | Relate help to the task at hand and let people skip it | adopt | A guide links from where its task happens; reading it is never forced | reading-page |
| reading-page-53 | Use the platform's terms in help: click, pointer, keyboard | adopt | Writing for desktop; owned by writing | writing |
| reading-page-54 | Don't explain how standard components work in help | adopt | Describe what this product's item does, not how a button works | writing |
| reading-page-55 | Show an unfamiliar control with a figure rather than a long description | adopt | A figure in the flow with a caption | images |
| reading-page-56 | Keep help content inclusive and in plain language | adopt | Owned by writing | writing |
| reading-page-57 | Keep tips short, one or two sentences, and for simple features | adapt | A tip is an inline message in the flow, not a transient popover; more than three steps belongs in the text | messages |
| reading-page-58 | Keep tooltips to describing one control, starting with a verb, at most 60 to 75 characters | adopt | Owned by tooltip; no tooltips on reading text | tooltip |
| reading-page-59 | Write links with descriptive text, never "click here" | adopt | Link text names the destination; owned by writing and link | link |
| reading-page-60 | Mark links in text with an underline and the accent, not colour alone | adopt | The accent's link line; owned by link and colour | link |
| reading-page-61 | Give forward and back navigation when people move between pages | adapt | The browser's back and forward, plus previous and next links at the end of the text and the nav bar's list of pages | nav-bar |
| reading-page-62 | Don't build a browser inside the page | adopt | External links open the site itself; no embedded browsing | link |
| reading-page-63 | Use one main scroll for the reading page | adopt | The main area scrolls; top bar and nav bar stay; no nested scroll in the same direction | app-shell |
| reading-page-64 | Avoid a scroll region inside another in the same direction | adopt | Code blocks and wide tables may scroll sideways inside the column; nothing scrolls vertically inside it | app-shell |
| reading-page-65 | Support standard scrolling and keyboard scrolling | adopt | Native page scroll; Space, Page Up and Down, Home and End work | accessibility |
| reading-page-66 | Make it apparent that more content follows | adopt | The text runs past the bottom of the window; no fixed-height boxes that hide it | reading-page |
| reading-page-67 | Keep bars visually distinct from content scrolling under them | adapt | The top bar and page header regions are fixed shell regions with their own surface and divider; no blur effect | app-shell |
| reading-page-68 | Scroll automatically only as far as needed to show a target | adopt | A heading link or search match scrolls the heading just below the fixed regions, no further | reading-page |
| reading-page-69 | Offer in-page navigation by heading for long texts | adapt | An "On this page" list of section headings in the nav bar or below the page header, linking to each heading; the current section marked as the current place | nav-bar |
| reading-page-70 | Give every heading a stable link target | adopt | Each section heading has an id people can link to | reading-page |
| reading-page-71 | Keep the reader's place when they return | adopt | Back to a reading page returns to the same scroll position | reading-page |
| reading-page-72 | Use progressive disclosure to keep long texts clean | adapt | Optional detail in a section stack whose header opens it; Dawid's rule: no chevrons for expand and collapse | reading-page |
| reading-page-73 | Align blocks of the flow to one edge; indent only to show subordination | adopt | Headings, paragraphs, figures and callouts share the column's left edge; lists indent | layout |
| reading-page-74 | Group related items by space before lines or containers | adopt | Paragraphs and figures grouped by gaps; dividers only between major parts | spacing |
| reading-page-75 | Leave negative space around the column to give it emphasis | adopt | Space right of the column stays empty; no cards or widgets in it | reading-page |
| reading-page-76 | Frame the page with bars: top bar, nav bar, page header | adopt | Regions table: top bar, nav bar, page header with title and path, no tabs | app-shell |
| reading-page-77 | Show supporting content in a side pane only when it is meaningful only next to the main text | adapt | Side pane off by default (choice "Side pane: off"); Material's 360 dp supporting pane is not used. A page that needs comments beside the text is a different template | app-shell |
| reading-page-78 | Present content in fewer nested levels on a large display | adopt | One page holds the whole text; no pagination into small pieces | reading-page |
| reading-page-79 | Keep actions out of the reading column | adopt | Best practice "Leave actions out of the reading column"; a page that needs actions is a tool page | reading-page |
| reading-page-80 | Support a distraction-free, full-width reading context | adapt | The nav bar can be hidden per app-shell; the column stays at the measure | app-shell |
| reading-page-81 | Write clearly: cut words, plain language, no jargon | adopt | Owned by writing | writing |
| reading-page-82 | Break text into sections, one idea each, most important first | adopt | Headings divide the text; each section opens with its point | writing |
| reading-page-83 | Use sentence case for headings, consistently | adopt | Owned by writing | writing |
| reading-page-84 | Keep a consistent vocabulary across pages | adopt | Owned by writing | writing |
| reading-page-85 | Keep focus order the same as the visual order of regions | adopt | Top bar, nav bar, main area; links in the text in reading order | accessibility |
| reading-page-86 | Support right-to-left reading order through standard components | adapt | The column and regions are placed by start and end edges, so a right-to-left text mirrors them; owned by layout | layout |
| reading-page-87 | Use page-by-page scrolling with an overlap line | adapt | Page Down scrolls a window's height; the browser keeps a line of overlap. No custom paging | reading-page |
| reading-page-88 | Use a feed of cards for browsing many items | adapt | Not used on a reading page; an index of guides is a list in the nav bar or a tool page | tool-page |
| reading-page-89 | Use small scroll bars in tight panels, all controls in that panel the same size | adapt | The reading page has no panel; its main area uses the standard scroll bar. Panel scroll bars are owned by app-shell | app-shell |
| reading-page-90 | Support Look to Scroll and other headset, TV and watch reading behaviour | leave | outside the desktop-only scope; headsets, TV and watch | reading-page |
| reading-page-91 | Show the right keyboard type; show a page control for paged scrolling | leave | outside the desktop-only scope; iOS and iPadOS | reading-page |
| reading-page-92 | Test legibility in different contexts | adopt | Check the column at 1440 px, at browser zoom and beside other surfaces before it ships | typography |
| reading-page-93 | Change type only through a role's tokens (size, weight, leading, tracking), never per page | adopt | A page that needs different type changes the role in text-styles, not its own copy | text-styles |
| reading-page-94 | Keep custom font accessibility features working: zoom, weight and size changes | adopt | Sizes in relative units so browser zoom and minimum-size settings still apply; the face keeps its weights | typography |
| reading-page-95 | Text in controls follows the control role, not the reading role | adopt | Buttons, fields and menus use the control text role even inside a reading page | text-styles |
| reading-page-96 | Set sensible limits if zoom is supported | adopt | The page sets no maximum zoom; the browser's zoom is left alone | layout |
| reading-page-97 | Keep one voice and fit the tone to the context | adopt | Plain and calm in guides, direct in warnings; owned by writing | writing |
| reading-page-98 | Use possessive pronouns sparingly | adopt | No "my" or "your" in headings and labels; owned by writing | writing |
| reading-page-99 | Give clear next steps on any blank screen | adopt | An empty page or list says what to do next; owned by messages | messages |
| reading-page-100 | Write clear error messages | adopt | Say what happened and what to do; owned by messages | messages |
| reading-page-101 | Show hints in text fields | adopt | Hints under a field, owned by form | form |
| reading-page-102 | Android screens measure spacing from distance to baselines | leave | outside the desktop-only scope; Android | reading-page |
