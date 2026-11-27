---
session_id:
  - 8b1b4119-96e8-4c6d-989b-1c1f73b71d56
---
# Dashboard: reference note

Guide page: `dashboard` (templates). The state of many things at once: a row of cards with figures, charts of the trends behind them, and the latest items in a table.

## Sources read

| Source | Page | URL |
|---|---|---|
| Apple | Charts | https://developer.apple.com/design/human-interface-guidelines/charts |
| Apple | Charting data | https://developer.apple.com/design/human-interface-guidelines/charting-data |
| Apple | Widgets | https://developer.apple.com/design/human-interface-guidelines/widgets |
| Apple | Collections | https://developer.apple.com/design/human-interface-guidelines/collections |
| Apple | Gauges | https://developer.apple.com/design/human-interface-guidelines/gauges |
| Apple | Boxes | https://developer.apple.com/design/human-interface-guidelines/boxes |
| Apple | Layout | https://developer.apple.com/design/human-interface-guidelines/layout |
| Apple | Designing for macOS | https://developer.apple.com/design/human-interface-guidelines/designing-for-macos |
| Material 3 | Canonical layout examples: overview | https://m3.material.io/foundations/layout/canonical-examples/overview |
| Material 3 | Canonical layout examples: feed | https://m3.material.io/foundations/layout/canonical-examples/feed |
| Material 3 | Layout overview: parts of layout | https://m3.material.io/foundations/layout/layout-overview/parts-of-layout |
| Material 3 | Grids and spacing: grids | https://m3.material.io/foundations/layout/grids-spacing/grids |
| Material 3 | Grids and spacing: spacing | https://m3.material.io/foundations/layout/grids-spacing/spacing |
| Material 3 | Desktop | https://m3.material.io/foundations/desktop |
| Material 3 | Cards: guidelines | https://m3.material.io/components/cards/guidelines |

## Apple

### Charts (https://developer.apple.com/design/human-interface-guidelines/charts)

The chart itself (anatomy, marks, axes, grid lines, colour, separators between stacked segments, accessibility labels, audio graphs, keyboard paths through data) is chart.md's. Page-level parts:

- An effective chart highlights a few key facts in a dataset so people can gain insight and decide: plans from a forecast, past performance and trends, progress towards goals.
- Anatomy, in short: marks (bar, line, point) plotted in a plot area; scales map values to position, colour or height; axes with ticks, grid lines and labels; titles, subtitles, annotations and a legend; accessibility labels. See chart.md.
- Mark choice: bars compare categories or parts of a whole, and sums over time; lines show change and trend over time; points show individual values, relations, outliers and clusters; combine marks when it adds clarity. See chart.md.
- Axes: fixed or dynamic range by meaning (battery 0–100%; steps scale to the period's peak); lower bound by mark type (bars from zero; heart rate not from zero); familiar tick sequences (0, 5, 10); grid lines and labels light enough to keep data prominent. See chart.md.
- **Write descriptions that say what a chart does before people look at it**: titles and labels that state its purpose, for everyone and especially screen-reader users and people with some cognitive disabilities.
- **Summarise the chart's main message** in a title and subtitle so people get it without reading the details (Weather: rain in the next hour).
- **Keep a consistent visual hierarchy: the data most prominent**, descriptions and axes giving context without competing.
- **In a compact space, maximise the plot area's width**; keep vertical axis labels short; put units in the title.
- **Make every chart accessible** (VoiceOver, audio graphs); see chart.md.
- **Let people interact with data when it helps, but never require interaction to reveal critical information** (Stocks shows the period's line; dragging reveals a value).
- **Make interaction easy**: widen the hit target to the whole plot area so people can scrub. See chart.md.
- **Make an interactive chart easy to navigate by keyboard and Switch Control**: a logical path (along the X axis) or moving between subsets of values. See chart.md.
- **Help people notice important changes in a chart**: animate changes and also announce them for screen readers and people with animations off.
- **Align a chart with the surrounding interface**: its leading edge with other views' leading edge; grid-line labels on the trailing side; Y axis on the trailing side so tick labels don't stick out past the leading edge; a tick to anchor a stray label.
- Colour: **don't rely on colour alone to tell data apart**; add shapes or patterns (Health's circle and diamond for blood pressure). **Separate adjacent areas of colour** (gaps between stacked segments). See chart.md and colour.
- Accessibility labels: describe each important element or groups of them, or one summary for a small chart in a button; labels serve the chart's purpose (Maps summarises elevation over stretches; Health labels each bar); clarity with context; no subjective words; unambiguous formats ("June 6", "60 minutes"); describe what details represent, not their colours; refer to axes consistently; hide visible axis and tick labels from assistive technology. See chart.md.
- watchOS: avoid complex chart interactions; glanceable. Not desktop.

### Charting data (https://developer.apple.com/design/human-interface-guidelines/charting-data)

- Charts communicate complex information without much reading, from a simple glanceable graphic to a rich interactive centrepiece. Tasks: analysing trends (historical or predicted), **visualising the current state of a process, system or quantity that changes over time**, comparing items across categories or one item over time.
- **Not every dataset needs a chart.** If people only need the data, not information about it, offer a list or table they can scroll, search and sort.
- **Use a chart to highlight important information about a dataset**; charts draw the eye, so say clearly what people can learn.
- **Keep a chart simple and let people choose when they want more detail**; don't pack data in; reveal levels of detail or subsets gradually; offer versions with increasing functionality.
- **Make every chart accessible**: accessibility labels for values and components, and elements to interact with.
- **Prefer common chart types** (bar, line), which people already know how to read.
- **If a chart presents data in a novel way, teach people to read it** (Activity animates each ring in turn).
- **Look at the data at several levels**: macro (totals, averages), mid (useful subsets), individual points (draw attention to specific values). Showing these perspectives invites engagement. Figures: Stocks one-month line; Health Activity three bar charts.
- **Add descriptive text**: titles, subtitles and annotations stress the most important facts and actionable takeaways; a short headline or summary gives the essential information at a glance (Weather's "Chance of light rain in the next hour" above the hourly list). A headline doesn't replace accessibility labels.
- **Match a chart's size to its function, topic and detail**: big enough to read its labels and support its interactions; a small chart gives glanceable information about one item or previews a larger version shown in another view.
- **Keep multiple charts consistent, deviating only to highlight differences**: similar purpose, same type and style, so learning one teaches the others.
- **Keep continuity among charts of the same data**: one chart type and consistent colours, annotations, layouts and text across views (Health Trends' small charts expand to full versions with the same style, colours, marks and annotations).

### Widgets (https://developer.apple.com/design/human-interface-guidelines/widgets)

Widgets are home-screen, lock-screen, desktop and headset objects; their placement, sizes, rendering modes, galleries and update mechanics are outside the desktop-only scope. What carries over is how a glanceable summary of one thing is composed, which is what a dashboard card is.

- A widget gives quick access to essential information and focused interactions in another context, with timely, glanceable content.
- Anatomy: system family sizes small, medium, large, extra large, extra large portrait (figures: Calendar small shows one event; medium doubles width and adds tomorrow; large adds height and time-of-day; extra large shows four days, today's column wider), accessory circular, corner, inline, rectangular; support tables per device. Appearances (full colour, tinted, clear, monochrome, vibrant), rendering modes (full-color, accented, vibrant) and their per-platform tables. Outside the desktop-only scope.
- **Choose simple ideas tied to the app's main purpose**, with timely content (Weather: current, high and low, conditions).
- **Give quick access to the content people want**, with useful actions and deep links; repeating the app icon adds nothing.
- **Prefer information that changes through the day**, so it stays worth looking at.
- **Look for chances to surprise and delight** (a special look on birthdays).
- **Offer several sizes only when it adds value**: small shows one piece of information, larger ones add layers and actions; don't stretch small content to fill a big area; one size that fits the content beats all sizes.
- **Balance information density**: sparse looks pointless, dense isn't glanceable; give the essentials at a glance and details on a longer look; if too dense, use a larger size or graphics in place of text.
- **Show only what relates to the widget's main purpose**; larger sizes add range, not other topics (all Calendar sizes centre on events).
- **Use brand elements thoughtfully**; don't overpower the information; a small logo top right only when content comes from several sources.
- **Choose between showing content automatically and letting people configure it** (Stocks: pick symbols; Podcasts: recent automatically).
- **Don't mirror the widget's look inside the app** where it doesn't behave like one.
- **Say when signing in adds value** ("Sign in to view reservations").
- Updating: **keep it up to date** at a frequency that fits the data; **if people look more often than it updates, show when the data was last updated**. **Let dates and times refresh themselves**; **show content quickly without hiding stale data behind placeholders**. **Animate data updates**, up to 2 seconds, to show new information.
- Interactivity: clicking anywhere that isn't a button or toggle opens the app; buttons and toggles act in place (Reminders' completion toggles). **Offer simple, relevant functions and leave complexity to the app.** **Open the app at the right place**: deep link to the details of what was clicked (Stocks opens the symbol's page; figure: a medium Stocks list with name, graph and quote per row). **Stay glanceable and uncluttered with interactive targets**; avoid app-like layouts; targets big enough to hit with confidence.
- Margins: **standard 16 pt margins**; 11 pt for tighter groupings of graphics, buttons or background shapes; smaller on the Mac desktop and lock screen. **Match content corner radius to the widget's** (see shape; this system cuts corners).
- Text: **prefer the system font, text styles and symbols**; a custom font sparingly, often for the large figure with the system font for small text. **Avoid text smaller than 11 pt.** **Don't rasterise text.**
- Colour: **use colour to enhance without competing with content**. **Don't rely on specific colours to carry meaning**; add text and icons. **Use full-colour images sparingly** (media content), smaller than the widget.
- Full-colour mode: support light and dark (light backgrounds for light appearance). Accented: accent and primary groups. Vibrant: contrast, opaque grey values. Outside the desktop-only scope except the light appearance, which is this system's only theme.
- Previews and placeholders: **a realistic preview** in the gallery (simulated data if real data is slow). **Placeholders that make the item recognisable**: static parts plus semi-opaque shapes for dynamic content, rectangles of different widths for lines of text, squares for images (figure: Tips widget with three bars, then real text). **Write a short description beginning with a verb** ("See the current weather...", "Keep track of..."), without "This widget shows"; sentence case. Group sizes with one description; colour the Add button. Gallery mechanics are outside the desktop-only scope.
- iOS/iPadOS lock screen and Always-On, Live Activities, StandBy and CarPlay (red tint at night), HomeView; visionOS (surfaces, distance thresholds, 75–125% scaling, mounting and treatment styles); watchOS (meaningful background colour, relevance). Specification tables of point sizes for iOS, iPadOS, visionOS and watchOS. All outside the desktop-only scope.

### Collections (https://developer.apple.com/design/human-interface-guidelines/collections)

- A collection presents an ordered set of content in a visual layout; ideal for image-based content.
- **Use the standard row or grid layout**; avoid custom layouts that confuse or draw attention to themselves.
- **Use a table rather than a collection for text**; scrolling lists are easier to read.
- **Make it easy to choose an item**; padding around items keeps hover and focus visible and stops overlap.
- **Add custom interactions only when needed.**
- **Animate insertions, deletions and reorders** to give feedback.
- iOS/iPadOS: **be careful with dynamic layout changes**; keep them easy to follow; don't change layout while people are using it unless they asked. This applies to any window that rearranges.

### Gauges (https://developer.apple.com/design/human-interface-guidelines/gauges)

The gauge and capacity bar as components are progress.md's and chart.md's. Page-level parts:

- A gauge shows a value within a range, on a circular or linear path, with an indicator (standard) or a fill (capacity). It can give context about the range (labelled high and low, a colour spectrum). Accessory variant echoes watch complications (outside the desktop-only scope).
- **Label the current value and both ends of the range succinctly**; screen readers read them.
- **Consider a gradient fill to show the gauge's meaning** (hot to cold).
- macOS level indicators: capacity (continuous: a track that fills; discrete: equal segments that fill whole, never partly, one per unit), rating, relevance (shaded bar, e.g. in search results). **Use continuous for large ranges**; segments get too small. **Change the fill colour at significant levels** (very low, very high, past the middle) or show tiers (figure: red, yellow, green tiers).

### Boxes (https://developer.apple.com/design/human-interface-guidelines/boxes)

The box as a container is card.md's and surface's. Page-level parts:

- A box groups logically related information and controls with a border or background, optionally titled.
- **Keep a box small relative to its container**; one close to the window's size stops communicating grouping and crowds other content.
- **Use padding and alignment for subgroups inside a box, not nested boxes**, which make the interface busy and constrained.
- **Give a box a short title if it clarifies the contents**; it also helps screen-reader users predict what is inside. **Write it as a brief phrase in sentence case, without ending punctuation.**
- macOS shows a box's title above it. iOS/iPadOS use secondary and tertiary backgrounds.

### Layout (https://developer.apple.com/design/human-interface-guidelines/layout)

See tool-page.md for the rest of this page. What bears on a dashboard:

- **Order content by importance**: top and leading side first.
- **Align elements to make them easy to scan; indent only to show hierarchy.**
- **Group related items** with negative space, containers or separator lines.
- **Use progressive disclosure** to keep the first view clean; reveal more on demand.
- **Keep functionality the same as space changes; change only how much shows.**
- macOS: **avoid controls or critical information at the bottom of the window.**
- tvOS grid tables (2 to 9 columns, 40 pt horizontal spacing, 100 pt minimum vertical spacing), **extra space for titled rows**, **consistent spacing so a grid reads as a grid**, symmetric partly hidden items. The values are TV-only; the two rules in bold apply to any grid of cards.

### Designing for macOS (https://developer.apple.com/design/human-interface-guidelines/designing-for-macos)

See tool-page.md for the rest of this page. What bears on a dashboard:

- **Use large displays to show more content in fewer nested levels, at a comfortable density that doesn't strain.**
- **Allow personalisation**: configure windows to show the views people use most.

## Material 3

### Canonical layout examples: overview (https://m3.material.io/foundations/layout/canonical-examples/overview)

See tool-page.md for the rest of this page.

- **Use a feed layout to arrange cards in a configurable grid for a quick, convenient view of a lot of content.** Figure: a course list in a feed at a medium breakpoint, 8 cards in one pane, a bar above and a rail at the leading side.

### Canonical layout examples: feed (https://m3.material.io/foundations/layout/canonical-examples/feed)

Page layout: intro figure, usage, dividing space, a section per breakpoint, each with captioned figures.

- A feed uses a grid composition for quick browsing and discovery (news, photos, social media). Figure: an education app in a feed.
- **Use a feed to show different pieces of content through cards and lists.** Grids adapt from one to many columns, so feeds work at almost any size (figure: 2 columns on mobile, 4 on a tablet).
- Dividing space: content of varying proportions and sizes (figure: one pane with 2 columns of small cards, another with 1 large card). **Use size and position to show relationships between items.** **Items reflow when available space changes.** **The order of items is set by their position.** Items can change size to group content (figure: a prominent lead article in a news feed).
- Compact: stack vertically, each item full width. Medium: different widths, several columns (figure: 4 equal columns). Expanded and up: different widths, several columns; **the number of columns usually increases at larger widths**; column width can grow too.

### Layout overview: parts of layout (https://m3.material.io/foundations/layout/layout-overview/parts-of-layout)

See tool-page.md for the rest of this page.

- **The layout grid is the base of every layout**: group related information in columns, apply spacing consistently, create focal points for primary actions, align bars, rails and panes. Column count, width and spacing change with breakpoint (figure: compact and expanded windows with different grids).
- **All content must be in a pane**; a dashboard is a one-pane layout.

### Grids and spacing: grids (https://m3.material.io/foundations/layout/grids-spacing/grids)

Page layout: key points, how to use grids (columns, bars and rails, panes), rulers with a numbered figure, ruler options; captioned figures. Column values are layout's.

- Layouts sit on a grid that adapts across breakpoints; scaffold parts are placed on it; the grid's structure and spacing give the product character.
- **Start with columns**: count, width and spacing change with size; more columns show more content or controls (figures: 4 columns on compact, 8 on an unfolded foldable).
- **Place bars and rails first**, nearest the edges of the usable space (navigation bar and rail, toolbars, app bars); on large screens the rail region usually holds a navigation rail.
- **Then place panes** in the main region by space and structure; see the canonical examples (figure: 1 pane on mobile; primary and supporting panes on a foldable).
- Rulers: global alignment lines for consistent focal points. Figure parts: 1 margin, 2 bar or safety region, 3 title, 4 content 1, 5 content 2, 6 content 3, 7 content 4, 8 bar or safety region, 9 rail. Bar and safety rulers keep app bars clear of system UI (mobile). **Title ruler aligns the screen's title, icons and components in the app bar.** **Content rulers anchor key content**: the first for major blocks (hero, headline, primary components), secondary ones for where supporting text or actions start. Realigning primary content to a content ruler builds hierarchy and rhythm.
- Ruler options: margin rulers can be narrower or wider to change negative space; components and media can use different margins (full-width photo grid, search with wide margins).

### Grids and spacing: spacing (https://m3.material.io/foundations/layout/grids-spacing/spacing)

See tool-page.md for the rest of this page. What bears on a dashboard:

- **A spacious layout feels calm and open; a denser one serious and focused.** Desktop can use more generous spacing than mobile.
- Explicit grouping (outlines, dividers, shadows; a card) and implicit grouping (proximity).
- **Rhythm: cards keep consistent horizontal spacing when their heights vary.** **Similarity: similar elements share spacing and size.**
- **Give the most important content prominence with generous space and the brightest surfaces.** **Keep focal points (titles, key figures) in a consistent place across pages.** **Negative space frames and emphasises.**

### Desktop (https://m3.material.io/foundations/desktop)

See tool-page.md for the rest of this page. What bears on a dashboard:

- **More screen, more done**: denser layouts that show more at once; don't scale elements up to fill space.
- **Balance efficiency with simplicity**: show a lot without overwhelming; balance density with clarity.

### Cards: guidelines (https://m3.material.io/components/cards/guidelines)

Page layout: usage with variant figures and do and don't, numbered anatomy (6 parts), part sections, cards in a collection, adaptive design, behaviour with do and don't. The card itself (variants, anatomy, content blocks, dividers, media, text over images, actions, overflow menu, expanding and scrolling inside) is card.md's. Page-level parts:

- **Use a card for content and actions on one topic**, easy to scan, with clear hierarchy; cards can be entry points to deeper detail.
- Cards show together in a grid, vertical list or carousel (do: cards shown together in a grid). **Don't force content into cards when spacing, headlines or dividers would make a simpler hierarchy** (don't: albums as a vertical list of cards).
- Variants elevated, filled, outlined, chosen by style alone; anatomy 1 container, 2 image, 3 button, 4 supporting text, 5 subhead, 6 headline. See card.md.
- **Primary action area: a card can be one large target that opens its detail.** See card.md.
- Cards in a collection: **cards in a collection share one resting level**, co-planar, unless picked up or dragged. **If a collection can be filtered, the filter applies to every card**, and **filter and sort options sit outside the collection** (figure: sort by date above the cards). **Organise collections in a straightforward, easy-to-use way** (figure: an 8-card template). Grid (default; staggered and mosaic custom grids), vertical list, carousel.
- Adaptive design: as the layout scales, card position and alignment change (figure: 2 cards in a row on mobile, 4 on a tablet); a horizontal card at compact can become a larger vertical one at expanded. Start presentation changes with spacing. **On large screens use several columns; avoid stretching elements across the screen; rearrange groups of related cards into rows.** On compact screens swap cards for lists (outside the desktop-only scope).
- Behaviour: expand with a container transform for hero moments; forward and backward transitions to navigate (see motion). Swipe one action per card, pick up and move raises elevation without pushing others aside (touch gestures outside the desktop-only scope; moving is card.md's). Content taller than the card's maximum is truncated and shown by expanding; on desktop card content can expand and scroll within the card. See card.md.

## Where they agree

- A summary page puts a few chosen facts where they can be read at a glance, with details one step away (Apple: glanceable widgets that deep link to the details; Material: cards as entry points to deeper detail).
- Each item on the page covers one topic and shows only what serves it.
- Arrange items in a standard grid or row; keep spacing consistent so the grid reads as a grid; the most important first.
- Text-heavy items belong in a list or table, not cards or a collection.
- Don't wrap everything in containers: use space, headings and dividers where they make a simpler hierarchy (Apple: no nested boxes, keep boxes small; Material: don't force content into cards).
- Desktop width shows more at once, at a density that stays clear; don't scale items up to fill space.
- Use common chart types, keep charts of the same data consistent, summarise each chart's message in text, and never rely on colour alone.
- Animate data updates and changes so people notice them, and announce them for people who don't see the animation.
- Filters or configuration for a set of items sit outside the set and apply to all of it.

## Where they differ

- Number of columns: Material increases columns with width and gives column grids and rulers; Apple gives fixed grid tables only for TV and otherwise asks for standard row or grid layouts. This system follows Apple: a standard grid whose columns come from layout (columns fill the width and end level).
- Padding inside a summary item: Apple gives 16 pt standard and 11 pt tight margins and an 11 pt minimum text size; Material leaves card padding to the card spec. This system follows Apple's rule that items keep standard margins and readable text, with the values from card and text-styles.
- Grouping style: Apple groups with a box (border or background) and warns against large or nested boxes; Material offers elevated, filled and outlined cards chosen by style alone. This system follows Apple: one card style from surface, no nested cards.
- Interaction: Apple says a glanceable item opens the app at the right place and keeps in-place actions simple; Material lets a card hold buttons, chips, sliders and overflow menus. This system follows Apple: each card and chart opens its detail page; actions live on that page.

## Source rules, word for word

Every rule on the source pages this note carries, in the source's own words: each Apple paragraph that opens with a bold rule, and each Material do, don't and caution caption. After each, the rows of the "For this system" table that decide it. `check.py --live` reads the pages again and fails a rule that is missing here or has no row.

### Widgets (https://developer.apple.com/design/human-interface-guidelines/widgets)

Best practices:

- **Choose simple ideas that relate to your app’s main purpose.** → 03
- **Aim to create a widget that gives people quick access to the content they want.** → 03, 06
- **Prefer dynamic information that changes throughout the day.** → 03
- **Look for opportunities to surprise and delight.** → 64
- **Offer widgets in multiple sizes when doing so adds value.** → 04, 12
- **Balance information density.** → 10
- **Display only the information that’s directly related to the widget’s main purpose.** → 04
- **Use brand elements thoughtfully.** → 38
- **Choose between automatically displaying content and letting people customize displayed information.** → 31
- **Avoid mirroring your widget’s appearance within your app.** → 59
- **Let people know when authentication adds value.** → 60

Best practices > Updating widget content:

- **Keep your widget up to date.** → 33
- **Use system functionality to refresh dates and times in your widget.** → 65
- **Use animated transitions to bring attention to data updates.** → 36

Best practices > Adding interactivity:

- **Offer simple, relevant functionality and reserve complexity for your app.** → 08
- **Ensure that a widget interaction opens your app at the right location.** → 07
- **Offer interactivity while remaining glanceable and uncluttered.** → 08, 10

Best practices > Choosing margins and padding:

- **In general, use standard margins to ensure legibility.** → 40
- **Coordinate the corner radius of your content with the corner radius of the widget.** → 41

Best practices > Displaying text in widgets:

- **Prefer using the system font, text styles, and SF Symbols.** → 39
- **Avoid very small font sizes.** → 39
- **Avoid rasterizing text.** → 66

Best practices > Using color:

- **Use color to enhance a widget’s appearance without competing with its content.** → 37
- **Convey meaning without relying on specific colors to represent information.** → 37
- **Use full-color images judiciously.** → 67

Rendering modes > Full-color:

- **Support light and dark appearances.** → 62

Rendering modes > Accented:

- **Group widget components into an accented and a primary group.** → 61

Rendering modes > Vibrant:

- **Offer enough contrast to ensure legibility.** → 61
- **Create optimized assets for the best vibrant effect.** → 61

Previews and placeholders:

- **Design a realistic preview to display in the widget gallery.** → 61
- **Design placeholder content that helps people recognize your widget.** → 35
- **Write a succinct widget description.** → 61
- **Group your widget’s sizes together, and provide a single description.** → 61
- **Consider coloring the Add button.** → 61

Platform considerations > iOS, iPadOS:

- **Support the Always-On display on iPhone.** → 61
- **Offer Live Activities to show real-time updates.** → 61
- **Limit usage of rich images or color to convey meaning in StandBy.** → 61

Platform considerations > visionOS:

- **Adapt your design and content for the spatial experience Apple Vision Pro provides.** → 61
- **Test your widgets across the full range of system color palettes and in different lighting conditions.** → 61
- **Design a responsive layout that shows the right level of detail for each of the two thresholds.** → 61
- **Offer widget family sizes that fit a person’s surroundings well.** → 61
- **Display content in a way that remains legible from a range of distances.** → 61
- **Elevated style** → 61
- **Recessed style** → 61
- **Choose the mounting style that fits your content and the experience you want to create.** → 61
- **Test your elevated widget designs with each system-provided frame width.** → 61
- **Choose the paper style for a print-like look that feels more like a real object in the room.** → 61
- **Choose the glass style for information-rich widgets.** → 61

Platform considerations > watchOS:

- **Provide a colorful background that conveys meaning.** → 61
- **Encourage the system to display or elevate the position of your watchOS widget in the Smart Stack.** → 61

## Page sections

Source page format: Apple's pages run abstract, anatomy (charts, widgets, gauges), best practices, topic sections (marks, axes, descriptive content, colour; updating, interactivity, margins, text) and platform considerations, with paired correct and incorrect figures and specification tables. Material's feed and grid pages run key points, usage, dividing space and a section per breakpoint with captioned figures and numbered ruler figures; cards guidelines adds usage with do and don't figures, numbered anatomy, collections, adaptive design and behaviour. The guide page copies the template form: purpose, a region diagram with numbered regions, choices, behaviour, best practices and do and don't pairs.

| Guide section | Rows |
|---|---|
| Purpose | 01-03, 12, 47 |
| Regions | 04-06, 13, 14, 18, 20, 29, 30, 33, 47, 50, 51 |
| Choices | 10, 11, 17, 23, 39, 40 |
| Behaviour | 06, 07, 09, 19, 31-36, 55, 56, 65 |
| Best practices | 04, 05, 08, 09, 15, 16, 21, 22, 24-28, 37, 38, 41-46, 48, 49, 52-54, 57-60, 64, 66, 67 |
| Do and don't | 02, 09, 15, 25, 26, 34, 37, 45 |
| Left out | 61-63 |

### Regions

1. **Top bar**: the product's sections; filled by `top-bar`. Source: Material grids, place bars first; Material feed figure, bar above.
2. **Nav bar**: the section's pages, the dashboard first; filled by `nav-bar`. Source: Material feed figure, leading rail; grids, rail region holds the navigation rail.
3. **Page header**: the dashboard's title, the period it covers and when the data was last updated; the period applies to every row; filled by `page-header`. Source: Material cards, filter and sort outside the collection; Apple widgets, show when data was last updated.
4. **First row, cards**: one card per thing watched, each with the same figures, each opening its detail page; filled by `card`. Source: Apple widgets (glanceable summary, deep link); Material feed and cards in a collection.
5. **Second row, charts**: two charts of the trends behind the cards' figures, each headed by its main message; filled by `chart`. Source: Apple charts and charting data.
6. **Last row, latest items**: a few table rows and a link to the full list; filled by `data-table`. Source: Apple charting data, a table when people only need the data; collections, a table for text.

### Do and don't

1. **Do:** cards in a row share one height and equal gaps. **Don't:** cards of different heights with uneven gaps, so the row no longer reads as a grid. Source: Material spacing, rhythm figure; Apple layout, consistent spacing; row 15.
2. **Do:** the latest items as plain table rows under a heading. **Don't:** each item wrapped in its own card in a vertical list. Source: Material cards don't figure, "don't force content into cards"; Apple collections, a table for text; rows 02, 25.
3. **Do:** one card holding a figure, a label and a detail line, grouped by spacing. **Don't:** a card holding smaller cards inside it. Source: Apple boxes, no nested boxes, keep boxes small; row 26.
4. **Do:** a chart headed "Cost fell 12% this week" above the line. **Don't:** a chart headed only "Cost", leaving people to work out the trend. Source: Apple charts, summarise the main message; charting data, descriptive text; rows 09, 45.
5. **Do:** a card's failed count shown with the error icon, the word Failed and the status colour. **Don't:** the same figure shown only in red. Source: Apple charts and widgets, don't rely on colour alone; rows 37.
6. **Do:** while refreshing, cards keep their last figures with a progress mark. **Don't:** every card blanked to grey placeholder bars during a refresh. Source: Apple widgets, don't hide stale data behind placeholder content; row 34.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| dashboard-01 | Use a dashboard to show the current state of many things at once and the trends behind them | adopt | Purpose section: what is running, what waits, what it cost, the week's trend | dashboard |
| dashboard-02 | Don't use a chart or card for data people only need to read, scroll, search and sort; give them a table | adopt | Usage: working through a list is the tool page; the dashboard's last row is a short table | dashboard |
| dashboard-03 | Choose content tied to the product's main purpose, timely and changing through the day | adopt | Cards show live counts and cost for sessions, fleets and checks | dashboard |
| dashboard-04 | Show only what relates to each item's purpose; larger items add range, not new topics | adopt | One card per thing watched, each with the same figures | card |
| dashboard-05 | Give each card one topic, easy to scan, with a clear hierarchy of figure, label and detail | adopt | Card holds a label, a figure and one line of detail (card) | card |
| dashboard-06 | Make each card and chart an entry point that opens the detail of what it shows | adopt | Each card and chart links to its tool page; the whole card is clickable (interaction) | card |
| dashboard-07 | Open the detail at the right place, filtered to what was clicked | adopt | A card for waiting sessions opens the sessions page with Waiting selected in the nav bar | dashboard |
| dashboard-08 | Keep actions on a summary simple; leave complex work to the detail page | adopt | No actions inside cards; the page header holds at most one primary action | dashboard |
| dashboard-09 | Never require interaction to reveal critical information | adopt | Every card shows its figure; charts show their summary in a heading; hover only adds exact values | chart |
| dashboard-10 | Balance density: enough to be worth a look, not so much it stops being glanceable; essentials at a glance, details on a longer look | adopt | Choices: density comfortable; figures first, detail lines below | layout |
| dashboard-11 | Use a calm, spacious layout for a page read in one look | adopt | Choices: density comfortable | layout |
| dashboard-12 | Use the large window to show more at once in fewer levels; don't scale items up to fill space | adopt | Three rows in one view at 1440: cards, charts, latest items | dashboard |
| dashboard-13 | Order the page by importance: summary figures first, then trends, then the latest items | adopt | Regions: first row cards, second row charts, last row table | dashboard |
| dashboard-14 | Arrange items in a standard grid or row, not a custom layout | adopt | Cards in one row of equal columns; charts in a two-column row; table full width (layout Grid) | layout |
| dashboard-15 | Keep spacing consistent so the grid reads as a grid; keep horizontal gaps equal when card heights vary | adopt | One gap token between cards and between rows (spacing); cards in a row share one height | spacing |
| dashboard-16 | Give titled rows extra space between the title and the row above | adopt | Each row's heading takes the gap between groups from spacing | spacing |
| dashboard-17 | Let columns fill the width and add columns as the window widens, rather than stretching items | adapt | Columns fill the width and end level; narrower windows show fewer cards per row (layout); no column ruler system | layout |
| dashboard-18 | Use size and position to show relationships; order is set by position | adopt | Cards and the charts of their trends sit in the same left-to-right order | dashboard |
| dashboard-19 | Let items reflow when the space changes; don't change the layout while people use it unless they asked | adopt | Reflow happens only on resize; refreshed data never moves cards | layout |
| dashboard-20 | Place the bars and navigation first, then the content in one pane | adopt | Regions: top bar, nav bar, main area; no side pane | app-shell |
| dashboard-21 | Align titles and the leading edge of every row to one line | adopt | Page title, card row, chart row and table share one leading edge | layout |
| dashboard-22 | Align a chart's leading edge with the other views; keep axis labels from protruding past it | adopt | Chart plot areas start at the card row's edge; axis label placement is chart's | chart |
| dashboard-23 | Give the most important content prominence with space and the brightest surface | adopt | Card figures in the figure text style on the surface level (text-styles, surface) | text-styles |
| dashboard-24 | Keep focal points, such as titles and key figures, in the same place across pages | adopt | Every dashboard puts title and period in the page header and the cards first | dashboard |
| dashboard-25 | Group with containers only where they help; don't force content into cards when space, headings or dividers would do | adopt | Charts and the table sit on surfaces; headings and space separate rows; no card around the table | dashboard |
| dashboard-26 | Keep a container small relative to the window; don't nest boxes; group inside with padding and alignment | adopt | No card inside a card; a card spans one column, never the full width | card |
| dashboard-27 | Give a group a short title in sentence case without ending punctuation if it clarifies the contents | adopt | Row and chart headings follow writing | writing |
| dashboard-28 | Cards in a collection share one resting level | adopt | All cards on one elevation level (elevation) | elevation |
| dashboard-29 | Put filter and sort options for a set of items outside the set, and apply them to all of it | adopt | The period lives in the page header and applies to every card, chart and the table | page-header |
| dashboard-30 | Show the period or scope the page covers | adopt | Page header names the period ("Last 7 days") | page-header |
| dashboard-31 | Choose between showing items automatically and letting people choose what to watch | adopt | Cards show the fixed set of things watched; people can pin a saved filter as a card | dashboard |
| dashboard-32 | Let people configure the page to show the views they use most | adopt | Pinned cards and their order are kept per person | dashboard |
| dashboard-33 | Keep the data current at a frequency that fits it, and say when it was last updated if people look more often | adopt | Page header shows "Updated 2 min ago" beside the period | page-header |
| dashboard-34 | Show content quickly and keep stale data visible rather than hiding it behind placeholders | adopt | Old figures stay while new ones load, with a progress mark (motion: waiting shows progress) | motion |
| dashboard-35 | Make placeholders recognisable: static parts plus shapes standing in for figures and text lines | adapt | First load shows card frames with grey bars of different widths for text; square shapes, no rounding | progress |
| dashboard-36 | Animate data updates briefly so people notice new information, and announce them for people who don't see the animation | adapt | Changed figures use the motion page's update duration, not Apple's up to 2 s; a polite announcement names what changed (accessibility) | motion |
| dashboard-37 | Use colour to support content, never alone to carry meaning; add text and icons | adopt | Status in cards is an icon, a word and a colour (status-label); chart series follow colour's chart order | status-label |
| dashboard-38 | Use brand elements lightly so they don't overpower the information | adopt | The accent only for its five uses (colour); no logos in cards | colour |
| dashboard-39 | Use the product's text styles; a display face only for large figures; no text under 11 pt | adapt | Figures in the figure face, labels in the label style (text-styles); the caption size is the smallest | text-styles |
| dashboard-40 | Give summary items standard inner margins, tighter only for grouped graphics | adopt | Card padding comes from surface | surface |
| dashboard-41 | Match the content's corners to its container's corner radius | adapt | Items inside a card take the smaller cut at the same two corners as the card, never a rounded corner; the sizes are the shape page's | shape |
| dashboard-42 | Use common chart types people already know how to read; teach any new type | adopt | Line and bar charts only (chart) | chart |
| dashboard-43 | Keep charts consistent across the page; differ only to show a real difference | adopt | Both charts share axes style, period and colours | chart |
| dashboard-44 | Keep continuity between a chart and its expanded or detail version: same type, colours, marks and labels | adopt | The detail page's chart repeats the dashboard chart's style | chart |
| dashboard-45 | Summarise each chart's main message in a title or headline above it | adopt | Chart heading states the finding ("Cost fell 12% this week"); see writing | chart |
| dashboard-46 | Keep a chart simple; let people choose more detail | adopt | Charts show the trend; the detail page gives subsets and longer periods | chart |
| dashboard-47 | Look at the data at several levels: totals in cards, subsets in charts, single items in the table | adopt | The three rows are the three levels | dashboard |
| dashboard-48 | Match a chart's size to its job: small for a glance, large for exploring elsewhere | adopt | Two half-width charts; full charts live on detail pages | chart |
| dashboard-49 | Keep the data most prominent; descriptions and axes give context without competing | adopt | Chart's own rules | chart |
| dashboard-50 | Use a table rather than cards or a collection for text items | adopt | Latest items are table rows | data-table |
| dashboard-51 | Show a short list of the latest items with a way to see them all | adopt | Last row: a few rows and a link to the full list | data-table |
| dashboard-52 | Label a gauge's value and both ends of its range | adopt | Capacity and budget bars in cards label value and limit (progress) | progress |
| dashboard-53 | Change a capacity fill at significant levels to mark them | adapt | A bar past its limit takes the status colour with its icon and word (status-label) | status-label |
| dashboard-54 | Fill a gauge with a gradient to show its meaning | adapt | Hueless greys and one accent: fills are a single colour; meaning comes from the label and status | colour |
| dashboard-55 | Make items easy to choose: padding so hover and focus show without overlap | adopt | Card hover and focus looks from interaction; gaps from spacing | interaction |
| dashboard-56 | Make the whole page keyboard reachable in visual order | adopt | Region order = keyboard order (app-shell); cards, then charts, then table | accessibility |
| dashboard-57 | Make every chart and card accessible: names, summaries, values by keyboard | adopt | Each card is a link with a name stating its figure; chart access is chart's | accessibility |
| dashboard-58 | Avoid controls or critical information at the bottom of the window | adopt | Nothing essential below the table | dashboard |
| dashboard-59 | Don't make an element look like a summary card if it doesn't behave like one | adopt | Only cards that open a page use the card look | card |
| dashboard-60 | Say when signing in or a setting would show more | adopt | A card with no data says what to do to fill it (writing: empty states) | writing |
| dashboard-61 | Widget sizes, placement contexts, rendering modes, gallery, lock screen, StandBy, watch, headset and TV specifics | leave | outside the desktop-only scope; home-screen and device mechanics | dashboard |
| dashboard-62 | Support light and dark appearances | leave | dark theme only; this system is light only, so only the light appearance applies | colour |
| dashboard-63 | Swap cards for lists on small screens; swipe actions on cards | leave | outside the desktop-only scope; phone layouts and touch gestures | card |
| dashboard-64 | Look for chances to surprise and delight | adapt | A calm page wins over special treatments; the only surprise is a changed figure, marked by the update animation (dashboard-36) | dashboard |
| dashboard-65 | Let the system refresh dates and times | adopt | "Updated 2 min ago" is drawn from a timestamp and keeps counting without a refetch | page-header |
| dashboard-66 | Don't rasterise text | adopt | All text on the page is live text, including chart headings and figures | accessibility |
| dashboard-67 | Use full-colour images judiciously | adopt | No images on cards or charts | card |
