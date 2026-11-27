---
session_id:
  - 4c4a4f2f-b4db-4b73-b669-8f22155a0135
title: Charting data
source: https://developer.apple.com/design/human-interface-guidelines/charting-data
json: https://developer.apple.com/tutorials/data/design/human-interface-guidelines/charting-data.json
section: Patterns
read: in full
applies_to_desktop: yes
guide_pages: [chart, dashboard, text-styles, accessibility]
---

# Charting data

> Presenting data in a chart can help you communicate information with clarity and appeal.

## Page structure

An introduction on what charts are for, then "Best practices" (three bold rules) and "Designing effective charts" (seven bold rules). Two side-by-side figures (Stocks line chart, Activity bar charts) sit in the second section; there are no do and don't pairs and no tables. Platform considerations say there is nothing extra for any platform.

## Rules and best practices

### Introduction

- Charts communicate complex information without requiring people to read and interpret a lot of text, and give room to express the personality of the experience and add visual interest.
- A chart can range from a simple glanceable graphic to a rich, interactive experience that is the centerpiece of an app and encourages people to explore the data from various perspectives.
- Charts help people with data-driven tasks such as: analyzing trends based on historical or predicted values; visualizing the current state of a process, system, or quantity that changes over time; evaluating different items, or the same item at different times, by comparing data across multiple categories.
- Not every collection of data needs a chart. If you only need to provide data, and not convey information about it or help people analyze it, consider offering it in other ways, such as a list or table that people can scroll, search, and sort.

### Best practices

- **Use a chart when you want to highlight important information about a dataset.** Charts are visually prominent and draw attention; use that by clearly communicating what people can learn from the data they care about.
- **Keep a chart simple, letting people choose when they want additional details.** Resist packing in as much data as possible: too much data is overwhelming, hard to use, and obscures relationships. For a lot of data or functionality, let people reveal it gradually, for example by choosing different levels of detail or subsets of data. To teach an interactive chart, offer several versions, each with more functionality than the last.
- **Make every chart in your app accessible.** A chart communicates visually, so besides the visual descriptions you display, provide both accessibility labels that describe chart values and components, and accessibility elements that help people interact with the chart (see Charts > Enhancing the accessibility of a chart).

### Designing effective charts

- **In general, prefer using common chart types.** People know bar and line charts, so they are more likely to already know how to read yours.
- **If you need to create a chart that presents data in a novel way, help people learn how to interpret the chart.** Example: when a Watch pairs with iPhone, Activity introduces the Activity rings by animating them individually, showing how each ring maps to the move, exercise, and stand metrics.
- **Examine the data from multiple levels or perspectives to find details you can display to enhance the chart.** Macro level: high-level summaries such as totals or averages. Mid level: useful subsets of the data. Individual data points: draw attention to specific values or items. Showing information that lets people view the chart from various perspectives encourages engagement.
- Figure: Stocks on iPhone, a line chart of a stock's performance over the chosen one-month period. Figure: Activity in Health on iPhone, three bar charts for the three Activity Rings over the chosen one-day period.
- **Aid comprehension by adding descriptive text to the chart.** Titles, subtitles and annotations emphasize the most important information and can highlight actionable takeaways. Brief descriptive text can serve as a headline or summary so people grasp essentials at a glance. Example: Weather shows "Chance of light rain in the next hour" above the scrolling list of hourly forecasts for the next 24 hours. A descriptive headline makes a chart more accessible but does not take the place of accessibility labels.
- **Match the size of a chart to its functionality, topic, and level of detail.** A chart must be large enough to comfortably show its details and expansive enough for the interactivity it supports. Make labels, annotations and other descriptive text easy to read, and give enough room to change the scope or investigate from different perspectives. A small chart suits glanceable information about one item, or a snapshot or preview of a larger version revealed in a different view.
- **Prefer consistency across multiple charts, deviating only when you need to highlight differences.** Charts with a similar purpose should not imply they are unrelated by using a different type or style each. A consistent visual approach lets people reuse what they learned. Use different types and styles when you need to highlight meaningful differences.
- **Maintain continuity among multiple charts that use the same data.** When several charts explore one dataset from different perspectives, use one chart type and consistent colors, annotations, layouts and descriptive text to signal the dataset is the same. Example: Health Trends shows small charts, each with a specific style for a recent trend (steps, resting heart rate); the expanded chart for an area uses the same style, colors, marks and annotations.

## Platform considerations

### macOS

- No additional considerations for macOS.

### Other platforms

- iOS, iPadOS, tvOS, visionOS, watchOS: no additional considerations. Examples on the page come from iPhone and Apple Watch apps.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| charting-data-01 | Use a chart to highlight important information about a dataset; use a list or table when people only need the data to scroll, search and sort. | adopt | State on the chart page when a chart is right and when a data table is. | chart |
| charting-data-02 | Keep a chart simple; let people reveal more detail (levels of detail, subsets) gradually, and teach interactive charts with versions that each add functionality. | adopt | Chart page shows a simple chart with detail on demand. | chart |
| charting-data-03 | Make every chart accessible: labels that describe values and components, and elements that let people interact. | adapt | ARIA names, a text summary and a data-table alternative stand in for accessibility labels and elements; keyboard-operable marks. The detail is on the HIG's Charts component page (see reference/patterns/chart.md). | chart, accessibility |
| charting-data-04 | Prefer common chart types (bar, line). | adopt | | chart |
| charting-data-05 | For a novel chart, help people learn to read it (the Activity rings example). | adopt | | chart |
| charting-data-06 | Examine the data at macro, mid and individual-point level and display totals, averages, subsets and highlighted values accordingly. | adopt | | chart, dashboard |
| charting-data-07 | Add descriptive text (title, subtitle, annotations, a headline summary); it does not replace accessibility labels. | adopt | Use text styles for chart title and subtitle. | chart, text-styles |
| charting-data-08 | Match chart size to functionality, topic and level of detail: large enough for labels and interaction, small for glanceable or preview charts. | adopt | Give size guidance at 1440 px for full and small (sparkline or preview) charts. | chart, dashboard |
| charting-data-09 | Keep charts with a similar purpose consistent in type and style; deviate only to show a meaningful difference. | adopt | | chart, dashboard |
| charting-data-10 | Charts of the same dataset use one type and consistent colours, annotations, layouts and text, including a small chart and its expanded version. | adopt | Colour must never be the only carrier; status colours pair with icon and word. | chart, dashboard |
