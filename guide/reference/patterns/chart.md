---
session_id:
  - 8b1b4119-96e8-4c6d-989b-1c1f73b71d56
---
# Chart: reference note

Guide page: `chart` (patterns). A chart draws numbers as shapes so their sizes and changes can be compared at a glance; every chart has a title, a legend, labelled axes and a caption, and shows exact values on hover and focus.

Material 3 has no chart or data visualisation page among its components, foundations or styles, so its side of this note rests on one article on its blog about accessible data visualisation. Apple's counterparts are charts, charting data and gauges. Dawid is red-green colour blind: every source rule on colour, patterns, labels and chart accessibility is kept in full. Chart colour order belongs to the `colour` page.

## Sources read

| Source | Page | URL |
|---|---|---|
| Apple | Charts | https://developer.apple.com/design/human-interface-guidelines/charts |
| Apple | Charting data | https://developer.apple.com/design/human-interface-guidelines/charting-data |
| Apple | Gauges | https://developer.apple.com/design/human-interface-guidelines/gauges |
| Apple | Drag and drop (only its chart lines; see data-table.md for the rest of this page) | https://developer.apple.com/design/human-interface-guidelines/drag-and-drop |
| Material 3 | Blog: Top tips for data accessibility | https://m3.material.io/blog/data-visualization-accessibility |
| Material 3 | Data visualisation component or foundation page: not on the site | No chart or data visualisation page in the components, foundations or styles indexes |

## Apple

### Charts (https://developer.apple.com/design/human-interface-guidelines/charts)

- What: an effective chart highlights a few key pieces of information so people gain insight and decide (weather, stock trends, fitness progress).
- Anatomy (figure: bar chart with callouts for axes, grid lines, marks, ticks, axis value labels, plot area):
  - mark: the shape for one data value; one or more series of values; the mark type (bar, line, point) sets the chart style; plotting puts marks in the plot area;
  - scale: maps values (numbers, dates, categories) to position, colour or height;
  - axis: frame of reference at the plot edges, one horizontal and one vertical, each a variable (time, amount, category);
  - ticks: reference points on an axis (0, 50%, 100%); grid lines run from ticks across the plot;
  - labels for axes, grid lines, ticks, marks; accessibility labels; titles, subtitles, annotations; a legend for properties not given by position, such as colour or shape for categories.
- Marks:
  - **Choose a mark type for what you want to say.** Bar: compare categories or parts of a whole; over time when each value is a sum (steps per day). Line: change over time; the slope shows the size of change and trends. Point: individual values; relation of two properties; outliers and clusters.
  - **Combine mark types when it adds clarity**, e.g. points on a line to show trend and individual values.
- Axes:
  - **Use a fixed or dynamic range depending on meaning.** Fixed when min and max mean something (battery 0–100%); dynamic when values vary widely and marks should fill the plot (Steps).
  - **Set the lower bound by mark type and use.** Bars from zero so heights compare; a zero floor can hide differences far from zero (heart rate).
  - **Prefer familiar tick sequences** (0, 5, 10, not 1, 6, 11).
  - **Tailor grid lines and labels to the use.** Too many overwhelm, too few make values hard to estimate; interactive charts can use fewer grid lines and lighter labels.
- Descriptive content:
  - **Write descriptions that say what the chart does before people look at it**: information-rich titles and labels; essential for VoiceOver users and some cognitive disabilities.
  - **Summarise the main message** in a title and subtitle (Weather's rain in the next hour).
- Best practices:
  - **Establish a consistent visual hierarchy**: data most prominent, descriptions and axes support without competing.
  - **In a compact space, maximise the plot width**: short vertical-axis labels, units in the title, long category labels inside the plot when they hide nothing.
  - **Make every chart accessible**: VoiceOver, accessibility labels for components, Audio Graphs (tones for values and trend, text summaries).
  - **Let people interact when it makes sense, but don't require interaction to reveal critical information** (Stocks: drag an indicator to see a value).
  - **Make it easy for everyone to interact**: when marks are too small to target, make the whole plot the hit target and let people scrub across it.
  - **Make an interactive chart easy to navigate by keyboard (full keyboard access) and Switch Control**: default is linear through elements; give a logical path (e.g. along the X axis) or let focus move among subsets of values for large datasets. Both help VoiceOver too.
  - **Help people notice important changes**: animate changes to marks or axes, and also signal them another way for VoiceOver users and people with animation off (accessibility notifications).
  - **Align a chart with surrounding elements**: leading edge with other views; vertical grid-line labels on their trailing side; Y axis on the trailing side so tick labels do not protrude; anchor a floating label to a grid line with a tick.
- Colour:
  - Colour can clarify, carry brand and give continuity; see inclusive colour.
  - **Avoid relying only on colour to tell data apart or to carry essential information.** Supplement with different shapes or patterns. Figure: Health's blood pressure chart uses a red circle for systolic and a black or white diamond for diastolic.
  - **Add visual separation between contiguous areas of colour.** Figure: storage bar with segments split by a narrow strip of empty space.
- Enhancing accessibility:
  - Default: an accessibility element per mark or group describing its value, and Audio Graphs.
  - **Consider Audio Graphs**, with a title and summary; without them, give an overview: chart type, what each axis represents, the axis bounds.
  - Important: unlike an image's single label, a chart often needs a label per important or interactive element; decide per mark or per group; one high-level label suits a small chart inside a button that opens the full one.
  - **Write accessibility labels that serve the chart's purpose**: Maps summarises elevation over portions of the route (figure: VoiceOver focus over about one fifth of the distance); Health labels every bar because the counts matter.
  - Label guidelines: **prioritise clarity and comprehensiveness** (context such as date or place, then the detail, no repeating the axis name); **avoid subjective terms** (rapidly, gradually, almost) and give actual values; **avoid ambiguous formats and abbreviations** ("June 6" not "6/6", "60 minutes" not "60m"); **describe what details represent, not what they look like** (name the series, not its colour); **be consistent about which axis you mention first**.
  - **Hide visible axis and tick labels from assistive technology**; values come through accessibility labels and Audio Graphs.
- macOS: no additional considerations. watchOS: avoid complex chart interactions; glanceable data.

### Charting data (https://developer.apple.com/design/human-interface-guidelines/charting-data)

- Charts communicate complex information without much text and add visual interest; from a glanceable graphic to a rich interactive centrepiece. Tasks: analyse trends (historical or predicted), see the current state of a changing process or quantity, compare items or times across categories.
- Not every dataset needs a chart: when data only needs to be provided, use a list or table people can scroll, search and sort.
- **Use a chart when you want to highlight important information about a dataset**; charts draw attention, so say clearly what people learn.
- **Keep a chart simple, letting people choose when they want more detail**: don't pack data in; reveal levels of detail or subsets gradually; offer versions with increasing functionality.
- **Make every chart accessible**: accessibility labels for values and components and accessibility elements for interaction, beyond the visual descriptions.
- **Prefer common chart types** (bar, line).
- **If a chart is novel, teach people to read it** (Activity rings animated one by one).
- **Examine the data at several levels**: macro (totals, averages), mid (useful subsets), individual points (specific values). Figures: Stocks line chart over one month; Health's three bar charts for one day.
- **Add descriptive text**: titles, subtitles, annotations, a headline summary ("Chance of light rain in the next hour"). A summary helps but does not replace accessibility labels.
- **Match the chart's size to its function, topic and detail**: large enough to read labels and annotations and for interaction; small charts for glanceable item data or a preview of a larger one.
- **Prefer consistency across charts, deviating only to highlight differences**: similar purpose, same type and style.
- **Keep continuity among charts of the same data**: one chart type, consistent colours, annotations, layout and text (Health Trends small and expanded charts).
- No platform considerations.

### Gauges (https://developer.apple.com/design/human-interface-guidelines/gauges)

- What: a specific value within a range; can label the high and low ends and use a colour spectrum.
- Anatomy: circular or linear path; standard style shows an indicator at the value; capacity style fills to the value. Accessory variant echoes watch complications (lock screen widgets).
- **Write succinct labels for the current value and both endpoints**; VoiceOver reads the visible labels.
- **Consider a gradient fill to show the gauge's purpose** (temperature from red, hot, to blue, cold).
- macOS (in full): level indicators show capacity, rating or (rarely) relevance. Capacity continuous: a translucent horizontal track filling with a solid bar. Capacity discrete: a row of equal rectangular segments, count equals capacity, segments fill completely, never partially. **Use continuous for large ranges** (segments get too small). **Consider changing the fill colour at significant levels** (very low, very high, past the middle); default fill is green; the whole indicator or a tiered sequence (figure: first eighth red, next three eighths yellow, next quarter green, last quarter empty). Rating style: see rating indicators. Relevance: a shaded bar, e.g. in sorted search results.
- tvOS not supported; others no additions.

### Drag and drop (https://developer.apple.com/design/human-interface-guidelines/drag-and-drop)

- Only this bears on charts: a dragged chart offers the native chart object first, then an image of it, and a destination takes the richest version it supports. See data-table.md for the rest of this page.

## Material 3

### Blog: Top tips for data accessibility (https://m3.material.io/blog/data-visualization-accessibility)

Layout: an introduction, six numbered tips each with a figure (undescribed images) and an "In practice" bullet list, then "Applying this guidance" and reading links.

1. Facilitate comparisons, across audio, haptic and visual forms: reduce what people must process to see how sets differ; keep comparable sets on the same scales and measures; offer controls such as filtering to find outliers; choose chart types that separate sets (lines show small changes over time).
2. Be a helpful guide: give a summary of what the chart conveys and refresh it when the data is filtered; don't just narrate the visuals; orient people (where they are, came from, can go), state data recency and collection method, standardise patterns and components across visualisations; let people explore and reorder with familiar tools such as sorting; link to the underlying data (CSV download or an accessible table).
3. Focus on what matters: accuracy, integrity, simplicity; every colour and element supports insight and reduces load. Use common charts (area, bar, donut, line); use colours that meet required contrast with adjacent elements (background, other marks, interaction states) together with an additional element or encoding to draw focus and carry meaning; make encodings represent the data accurately.
4. Provide structure: label legends, data points, axes and marks so nothing is ambiguous; give interactive charts proper markup (ARIA) for the data's organisation; support keyboard navigation without taxing people (fewer tab stops).
5. Embrace flexibility: palettes and axes that serve different needs, abilities, sizes and data types; where fitting, discoverable options for theme, contrast and density.
6. Exceed expectations: multisensory where the device allows (audio, haptic); performance and compatibility with assistive technology; polish.
- Applying: co-design with people of varying abilities; these tips are a starting point.

## Where they agree

- Never colour alone: Apple adds shapes or patterns; Material adds another element or encoding plus contrast.
- Label everything: titles, legends, axes, marks (Apple's descriptive content, Material's "provide structure").
- Summarise the main message in text; Material adds refreshing it after filtering.
- Prefer common chart types; keep charts simple and consistent with each other.
- Keyboard navigation with a sensible path and few stops.
- The data stays accurate and most prominent.

## Where they differ

- Underlying data: Material asks for a link to the data (CSV or accessible table); Apple says a table suits data that only needs looking up. Both adopted; no conflict.
- Theme and density options: Material suggests user options for theme, contrast and density; Apple says nothing. This system has one light theme; density is adopted from layout, theme choice is not offered.
- Gradients and traffic-light fills: Apple's gauges use red-to-blue gradients and red, yellow, green tiers; Material asks for contrast and a second encoding. This system follows Apple's practice of showing ranges, adapted so meaning never rests on hue.

## Source rules, word for word

Every rule on the source pages this note carries, in the source's own words: each Apple paragraph that opens with a bold rule, and each Material do, don't and caution caption. After each, the rows of the "For this system" table that decide it. `check.py --live` reads the pages again and fails a rule that is missing here or has no row.

### Charts (https://developer.apple.com/design/human-interface-guidelines/charts)

Marks:

- **Choose a mark type based on the information you want to communicate about the data.** → 05
- **Consider combining mark types when it adds clarity to your chart.** → 06

Axes:

- **Use a fixed or dynamic axis range depending on the meaning of your chart.** → 07
- **Define the value of the lower bound based on mark type and chart usage.** → 08
- **Prefer familiar sequences of values in the tick and grid-line labels for an axis.** → 09
- **Tailor the appearance of grid lines and labels to a chart’s use cases.** → 10

Descriptive content:

- **Write descriptions that help people understand what a chart does before they view it.** → 28
- **Summarize the main message of your chart to help make it approachable and useful for everyone.** → 12,39

Best practices:

- **Establish a consistent visual hierarchy that helps communicate the relative importance of various chart elements.** → 14
- **In a compact environment, maximize the width of the plot area to give people enough space to comfortably examine a chart.** → 15
- **Make every chart in your app accessible.** → 16
- **Let people interact with the data when it makes sense, but don’t require interaction to reveal critical information.** → 17
- **Make it easy for everyone to interact with a chart.** → 18
- **Make an interactive chart easy to navigate when using keyboard commands (including full keyboard access) or Switch Control.** → 19
- **Help people notice important changes in a chart.** → 20
- **Align a chart with surrounding interface elements.** → 21

Color:

- **Avoid relying solely on color to differentiate between different pieces of data or communicate essential information in a chart.** → 22
- **Aid comprehension by adding visual separation between contiguous areas of color.** → 23

Enhancing the accessibility of a chart:

- **Consider using Audio Graphs to give VoiceOver users more information about your chart.** → 59
- **Write accessibility labels that support the purpose of your chart.** → 27
- **Prioritize clarity and comprehensiveness.** → 27,28
- **Avoid using subjective terms.** → 31
- **Maximize clarity in data descriptions by avoiding potentially ambiguous formats and abbreviations.** → 32
- **Describe what the chart’s details represent, not what they look like.** → 33
- **Be consistent throughout your app when referring to a specific axis.** → 34
- **Hide visible text labels for axes and ticks from assistive technologies.** → 35

Platform considerations > watchOS:

- **In general, avoid requiring complex chart interactions in your watchOS app.** → 62

### Charting data (https://developer.apple.com/design/human-interface-guidelines/charting-data)

Best practices:

- **Use a chart when you want to highlight important information about a dataset.** → 01
- **Keep a chart simple, letting people choose when they want additional details.** → 03
- **Make every chart in your app accessible.** → 16

Designing effective charts:

- **In general, prefer using common chart types.** → 36
- **If you need to create a chart that presents data in a novel way, help people learn how to interpret the chart.** → 37
- **Examine the data from multiple levels or perspectives to find details you can display to enhance the chart.** → 38
- **Aid comprehension by adding descriptive text to the chart.** → 12
- **Match the size of a chart to its functionality, topic, and level of detail.** → 40
- **Prefer consistency across multiple charts, deviating only when you need to highlight differences.** → 41
- **Maintain continuity among multiple charts that use the same data.** → 42

### Gauges (https://developer.apple.com/design/human-interface-guidelines/gauges)

Best practices:

- **Write succinct labels that describe the current value and both endpoints of the range.** → 43
- **Consider filling the path with a gradient to help communicate the purpose of the gauge.** → 44

Platform considerations > macOS:

- **Continuous.** → 45
- **Discrete.** → 46
- **Consider using the continuous style for large ranges.** → 45
- **Consider changing the fill color to inform people about significant parts of the range.** → 47

## Page sections

Source page format: Apple's Charts page runs abstract, anatomy (a callout figure naming axes, grid lines, marks, ticks, labels and plot area), marks, axes, descriptive content, best practices, colour, accessibility and platform considerations; Charting data adds best practices and designing effective charts; Gauges has anatomy, best practices and a macOS section. Material has only a blog article of six numbered tips, each a short "In practice" list. The guide page copies Material's component format (usage, numbered anatomy, variants, behaviour, best practices, do and don't, specs, accessibility) and fills it from Apple's sections and the blog's tips.

| Guide section | Rows |
|---|---|
| Usage | 01-03, 05, 36, 40 |
| Anatomy | 04, 11, 12, 55, 60 |
| Variants | 05-08, 29, 36, 40, 43-47 |
| States | none |
| Behaviour | 13, 17-20, 50, 52, 53, 60, 61 |
| Best practices | 01-03, 09, 10, 14, 15, 21, 24-26, 31, 37, 38, 41, 42, 49, 51, 54, 57, 58 |
| Do and don't | 08, 22, 23, 33, 44, 47 |
| Specs | 09, 10, 23, 45 |
| Accessibility | 16, 19, 22, 25, 27-35, 39, 56, 59 |
| Left out | 48, 62 |

### Anatomy

1. **Title**: names what is counted and how it is split. Source: Apple's descriptive titles.
2. **Legend**: one key per series, in chart order, each key with its colour and its shape or dash. Source: Apple's legend (colour or shape for categories); the blog's "label legends".
3. **Value axis**: its unit, and ticks starting at 0 in familiar steps. Source: Apple's axis and ticks in the anatomy figure.
4. **Marks**: one bar per series per category, or a line with point marks. Source: Apple's marks and plot area.
5. **Category axis**: one label per group. Source: Apple's axis value labels.
6. **Caption**: the period, the main message and when the data was updated. Source: Apple's summary of the main message; the blog's data recency.
7. **Grid lines**: few and light, from the ticks across the plot. Source: Apple's grid lines in the anatomy figure. Not drawn yet.
8. **Tooltip**: exact value of the hovered or focused mark: series, category, value with unit. Source: Apple's interaction to reveal values. Not drawn yet.

### Do and don't

1. **Do:** two line series told apart by colour, a solid line with circles and a dashed line with squares, matched in the legend. **Don't:** two lines that differ only in colour. Source: Apple's blood pressure figure (circle and diamond) and "avoid relying solely on colour"; rows 22, 33.
2. **Do:** a stacked bar with a 1 px gap between its segments. **Don't:** the same bar with segments touching. Source: Apple's storage bar figure; row 23.
3. **Do:** a bar chart whose value axis starts at 0. **Don't:** the same bars on an axis starting at 40, making a small difference look large. Source: Apple's lower bound rule; row 08.
4. **Do:** a meter that shows its range by an accent ramp with labelled ends and a status label beside it at a threshold. **Don't:** a meter whose fill turns from green to red to signal a threshold. Source: Apple's gauge gradient and tiered fill figure, adapted; rows 44, 47.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| chart-01 | Use a chart to highlight important information in a dataset: trends, current state, comparison across categories | adopt | Usage section | chart |
| chart-02 | When data only needs to be looked up, use a table instead | adopt | Usage "don't use" links to data-table | chart |
| chart-03 | Show a few key pieces of information, not everything; reveal more detail on request | adopt | Best practices; detail in a linked view or table | chart |
| chart-04 | Name the parts: marks, plot area, axes, ticks, grid lines, labels, title, legend | adopt | Anatomy with numbered parts | chart |
| chart-05 | Choose the mark for the message: bars to compare categories or sums over time, lines for change over time, points for individual values and relations | adopt | Variants: bar, line; point marks on lines | chart |
| chart-06 | Combine marks when it adds clarity, such as points on a line | adopt | Line chart has point marks per series | chart |
| chart-07 | Use a fixed axis range when the ends mean something (0 to 100%), a dynamic range otherwise | adopt | Percent charts fixed 0–100% | chart |
| chart-08 | Start bar value axes at 0; a line may start elsewhere when differences lie far from 0 | adopt | Variants captions | chart |
| chart-09 | Use familiar tick steps: 0, 5, 10 or 0, 10, 20 | adopt | Ticks in steps of 1, 2, 5 times a power of ten | chart |
| chart-10 | Use few, light grid lines and quiet labels so the data stays prominent | adopt | Grid lines in --rule, labels in muted text | chart |
| chart-11 | Give every chart an informative title that says what is counted and how it is split | adopt | Anatomy part 1 | chart |
| chart-12 | Summarise the main message in text beside the chart | adopt | Caption states the period and the takeaway | chart |
| chart-13 | Refresh the summary when the data is filtered | adopt | Caption updates with the filter | chart |
| chart-14 | Data most prominent; axes and text support without competing | adopt | Marks full colour, rest in greys | chart |
| chart-15 | Maximise plot width: short value-axis labels, units in the title or axis title | adopt | Unit once on the value axis title | chart |
| chart-16 | Make every chart accessible: labels for components and values, keyboard reach | adopt | Accessibility section | accessibility |
| chart-17 | Don't require interaction to reveal critical information | adopt | Caption carries the key values; hover only adds exact values | chart |
| chart-18 | Make the whole plot the hit target when marks are small, and let people scrub across it | adopt | Hover anywhere in a category column shows its values | chart |
| chart-19 | Keyboard: a logical path along the category axis, or move by subsets for large data; few tab stops | adopt | Plot is one tab stop; left and right arrows move by category | accessibility |
| chart-20 | Signal changes to marks or axes beyond animation, for screen readers and reduced motion | adopt | Live region announces "Chart updated: 7 days"; motion owns the animation | motion |
| chart-21 | Align the chart's leading edge with the content around it; keep tick labels inside the edge | adopt | Plot aligns to the column; value labels sit inside the left edge | chart |
| chart-22 | Never use colour alone to tell series apart or carry meaning; add shapes or patterns | adopt | Each series has its own point shape, line dash and legend key; bars carry a direct label or pattern when more than 2 series | accessibility |
| chart-23 | Separate touching areas of colour with a gap | adopt | 1 px gap of the surface colour between stacked segments and adjacent bars | chart |
| chart-24 | Series take chart colours in a fixed order and keep them across charts | adopt | Order set by the colour page | colour |
| chart-25 | Chart colours meet the required contrast against the background, other marks and interaction states | adopt | Chart tokens checked at 3:1 against the surface and each other in red-green deficient simulation | colour |
| chart-26 | Status colours stay out of charts | adopt | Colour section | colour |
| chart-27 | Give each mark or group an accessible value; label per mark when values matter, per group or summary when the shape matters | adopt | Each mark has an accessible name "temet-work, Tue 24 Nov, 9 sessions" | accessibility |
| chart-28 | Give an overview for screen readers: chart type, what each axis shows, its bounds | adopt | Figure description on the chart | accessibility |
| chart-29 | A small chart inside a control takes one summary label | adopt | Sparkline in a card has one label | chart |
| chart-30 | Accessible labels give context then the value, not repeating the axis name | adopt | Series, category, value with unit | writing |
| chart-31 | Use actual values, not subjective words (rapidly, almost) | adopt | Captions and labels give numbers | writing |
| chart-32 | Avoid ambiguous formats and abbreviations: "June 6", "60 minutes" | adopt | Dates and units written out | writing |
| chart-33 | Describe what a series represents, never its colour | adopt | Names, not "the pink line" | writing |
| chart-34 | Mention axes in the same order every time | adopt | Category first, then value | writing |
| chart-35 | Hide visible axis and tick labels from screen readers | adopt | aria-hidden on axis text; values in mark labels | accessibility |
| chart-36 | Prefer common chart types: bar and line (also area, donut) | adapt | Bar and line only; no donut | chart |
| chart-37 | Teach people how to read a novel chart | adopt | A new form gets a one-line key in the caption | chart |
| chart-38 | Look at the data at several levels: totals, subsets, single points | adopt | Title total, legend subsets, tooltip points | chart |
| chart-39 | A headline summary helps but never replaces accessible labels | adopt | Both present | accessibility |
| chart-40 | Size the chart to its detail and interaction; small charts for glances or previews | adopt | Full chart and small chart sizes | chart |
| chart-41 | Keep charts of similar purpose in the same type and style; differ only to show a difference | adopt | One chart style system-wide | chart |
| chart-42 | Charts of the same data share type, colours, annotations, layout and text | adopt | Small and expanded versions match | chart |
| chart-43 | A gauge labels its current value and both ends of its range | adopt | Meter shows "62%" and 0, 100% | chart |
| chart-44 | Show a range's meaning with a gradient fill (hot red to cold blue) | adapt | A single-hue ramp of the accent, light to dark, with labelled ends; no red-to-blue | chart |
| chart-45 | Linear capacity gauge: a track that fills to the value; use continuous for large ranges | adopt | Meter track in --sunken, fill in Chart 1 | chart |
| chart-46 | Discrete capacity gauge: equal segments, one per unit, filled whole, never partly | adopt | Segmented meter for small counts (e.g. 4 agents) | chart |
| chart-47 | Change a gauge's fill colour at significant levels, or show tiered red, yellow and green | adapt | Thresholds are a status shown as a status label beside the meter; the fill never changes hue alone | status-label |
| chart-48 | Circular gauges and accessory (complication-style) gauges | leave | outside the desktop-only scope; widgets and watch faces | chart |
| chart-49 | Keep comparable sets on the same scale and measures | adopt | Side-by-side charts share the value axis | chart |
| chart-50 | Offer filtering to find outliers | adopt | Legend keys toggle series; period selector | chart |
| chart-51 | State data recency and how it was collected | adopt | Caption: period and "Updated 14:05" | chart |
| chart-52 | Let people sort and explore the data with familiar tools | adopt | "Show as table" opens a sortable data table | chart |
| chart-53 | Link to the underlying data as CSV or an accessible table | adopt | "Show as table" and "Download CSV" under the caption | chart |
| chart-54 | Encodings represent the data accurately | adopt | Bars from 0, no 3D, no truncated bars | chart |
| chart-55 | Label legends, data points, axes and marks unambiguously | adopt | Anatomy parts 2, 3, 5 and direct labels | chart |
| chart-56 | Mark up interactive charts with roles that describe their structure | adopt | role="img" with label for static; role="group" with labelled marks for interactive | accessibility |
| chart-57 | Palettes and axes that work for different needs, sizes and data | adopt | Palette tested for red-green colour blindness | colour |
| chart-58 | Offer theme, contrast and density options | adapt | Density follows layout; one light theme, no theme switch | layout |
| chart-59 | Multisensory output (audio graphs, haptics) where the device allows | adopt | Not drawn; screen readers get the summary and mark labels | accessibility |
| chart-60 | Exact values on hover and focus, in a tooltip with series, category and value with unit | adopt | Behaviour section; tooltip shows at once | tooltip |
| chart-61 | A dragged or copied chart offers the chart data first, then an image | adopt | Copy gives CSV rows, then an image | chart |
| chart-62 | Avoid requiring complex chart interactions on a watch | leave | outside the desktop-only scope; watchOS | chart |
