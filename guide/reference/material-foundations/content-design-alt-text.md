---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Alt text
source: https://m3.material.io/foundations/content-design/alt-text
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [images, chart, accessibility, writing]
---

# Alt text

> Effective alt text describes the meaning and context of images for screen reader users

## Page structure

"On this page": How to write great alt text; Context and nearby text; Types of imagery. Each has H3 subsections.
Almost every subsection is one or two paragraphs then a do / don't pair of photographs or app screenshots. Captions
start "check Do", "close Don't" or "exclamation Caution", followed by one sentence of guidance and a bold line
"Alt text: ..." giving the example string. Some figures stand alone with a plain caption. One video (motion example)
and two motion figures with empty alt. About 28 figures. No tables or token widgets.

## Rules, guidance and values

### How to write great alt text

**Overview.** Alt text is off-screen text read by screen readers, which read visible content (paragraphs, button
text) and hidden content (alt text for icons, headings). It also shows when an image fails to load; it tells people
what they need to know about an image they can't see.
- Do: write alt text that gives screen reader users context. "Two large and two small tin mugs."
- Don't: leave the automatically generated file name as alt text. "jpg - 0223939-330"

**When to use alt text.** If removing the image loses no information, it is decorative and needs no alt text or
caption. Mark it decorative with a null alt attribute, `alt=""`, which hides it from screen readers. Example: a
bitcoin illustration in a crypto article, `alt=""`.

**Focus on the meaning of the image.** Describe context and overall meaning, not details; in a shopping app, the
item for sale, not its surroundings. Alt text can help SEO, but its main purpose is usability for all.
- Do: focus on the important part. "A Scandinavian-style, copper-handled, cream-colored watering can."
- Don't: detailed description that adds nothing to the meaning ("On a window sill, a child's hands pours from ...").

**Keep it short.** Recommended length is 140 characters at most; some screen readers cut longer text off.
- Do: brief. "A small happy dog hanging out the passenger window of a vintage car."
- Don't: more than 140 characters ("An aqua colored vintage car is driven by a woman in a cowboy hat. A poodle-mix dog...").

**Don't start with "image of".** Screen readers already announce "image", so it becomes "image, image of".
- Do: describe the image, not the format. "A wooden box of artisan sourdough bread is carried by a baker."
- Don't: "Image of a wooden box of artisan sourdough bread ..."

### Context and nearby text

**Context matters.** Use adjacent text (body text, captions, headlines) to set the context and word choice. Don't
repeat the caption in the alt text (the listener hears it twice). Keep word choices consistent: not "antique" in the
caption and "vintage" in the alt text.
- Do: relate alt text to the context. Shopping app: "Brown oak dining chair."
- Do: change alt text depending on where the image is used. Decor blog: "Books on a wooden chair next to a vintage bathtub."

**Alt text is subjective.** It is a layer of creative expression that supports the goals and style of its context.
The same image gets different alt text in different settings; use the app or article and the caption to decide what
to emphasise.
- Do: consistent with the caption. "A well composed photo of a photographer waiting for the perfect shot of sailboats."
- Don't: ignore the caption; alt text must correspond to adjacent text. "A black and white photo of a woman standing on a pier while looking at sailboats."
- Do: focus on meaning. "A black and white photo of woman looking at sailboats from a pier."
- Do: reinforce ideas in the caption. "A photographer stands on a pier between 2 dock posts looking at sailboats."
- Don't: details not relevant to the context. "...a female photographer ... on a Venetian pier."

**Captions should benefit all users.** A caption is useful to sighted and screen reader users alike; it supports the
image rather than duplicating it, and a good caption makes alt text easier.
- Do: the meaning in a few words. Caption "Pigeons have a distinct silhouette", alt "Flying pigeons."
- Don't: repeat the caption as the alt text.

### Types of imagery

**When to describe the type of image.** Sometimes naming the type helps: chart, infographic, map, graph,
screenshot, headshot, diagram.
- Caution: be careful with alt text that names the type. "Map of Denver Rd. Park and surrounding area."

**Charts and graphs.** Alt text matters most for visualisations. Charts are either editorial (support a purpose or
key takeaway) or open-ended (general analysis). Consider the chart's core purpose and what someone needs to use it.
Link to the source data when available. Summarise the main purpose; explain takeaways in context rather than every
data point. Formula: "Summary of [data type] + [reason for showing the chart]."
- Do: meaning plus key data points. "Summary of interest in Manchester City, which is almost double that of Liverpool. Manchester interest peaks at 100 at 6pm. Liverpool peaks at 40 at 3am and 12:30pm."
- Don't: copy data points. "Interest in Manchester City: 12am=40, 12pm=56, ..."

*Charts for editorial use* support a key takeaway; the takeaway and its confirming data points are the alt text,
drawn from body text, labels and text in the graph.
- Do: main takeaway and metrics. "Your step count was 55% higher this week vs last week with 4,106 additional steps on average."

*Charts for analysis* are read as a whole, can be dense, sit beside related charts and have many takeaways. With one
or two key takeaways, include them. With many, avoid introducing bias: point to exploration (a link to the data),
emphasise key data points or say there is no single takeaway.
- Do: general structure plus where to investigate. "Comparison of annual high, avg, and low temperatures. Visit the link provided to explore the data in detail."
- Don't: summarise a chart meant for analysis. "High, average, and low temperatures varied widely over the course of the year."

*Use interactive charts.* For complex analytical visualisations prefer interactive charts to static images; a
tooltip can show detail for a data point. (Links "Top Tips for Data Accessibility".)

**Video and motion alt text.** Animated information not elsewhere on screen is informative and needs alt text.
Long-form video uses video description (narration of visuals) and needs no alt text. For GIFs and motion assets,
highlight the important points: the heading or title you would give it is likely the alt text.
- Do: summarise the motion. "A tooltip labeled "star" appears when a cursor hovers over a star icon."
- Don't: describe every aspect of the motion ("A hand-shaped cursor lands on a star-shaped icon and then ...").

## Where Apple's guidance differs

Apple agrees on every point (apple-foundations/accessibility.md#accessibility-13: describe content for screen
readers, images have alt text; #accessibility-14: captions and descriptions for audio and video). The Apple notes do
not cover alt text wording.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| content-design-alt-text-01 | Every informative image has alt text that gives screen reader users context. | adopt | | images, accessibility |
| content-design-alt-text-02 | Never leave a generated file name as alt text. | adopt | | images |
| content-design-alt-text-03 | An image whose removal loses no information is decorative: `alt=""`, no caption. | adopt | Decorative icons beside a word also get `aria-hidden="true"`. | images, icons, accessibility |
| content-design-alt-text-04 | Describe the meaning and context of the image, not its details; the subject that matters in this context. | adopt | | images |
| content-design-alt-text-05 | Alt text is 140 characters or fewer. | adopt | | images |
| content-design-alt-text-06 | Don't start alt text with "image of" or "picture of"; describe the image, not the format. | adopt | | images |
| content-design-alt-text-07 | Take context and word choice from adjacent text (body, caption, headline); use the same words as the caption. | adopt | | images, writing |
| content-design-alt-text-08 | Never repeat the caption as the alt text. | adopt | | images |
| content-design-alt-text-09 | The same image gets different alt text in different places; emphasise what the context needs and reinforce the caption. | adopt | | images |
| content-design-alt-text-10 | Leave out details not relevant to the context. | adopt | | images |
| content-design-alt-text-11 | Captions help sighted and screen reader users alike, support the image and don't duplicate it. | adopt | | images |
| content-design-alt-text-12 | Name the image type (chart, infographic, map, graph, screenshot, headshot, diagram) only when it helps, and with care. | adopt | | images, chart |
| content-design-alt-text-13 | Chart alt text states the chart's purpose and takeaways in context, not every data point: "Summary of [data type] + [reason for showing the chart]". | adopt | | chart |
| content-design-alt-text-14 | Link to the data behind a chart when available. | adapt | Every chart has a "Show as table" control or a linked data table (data-table) as its data source. | chart, data-table |
| content-design-alt-text-15 | Editorial charts: alt text gives the main takeaway and the metrics that confirm it, taken from body text and labels. | adopt | | chart |
| content-design-alt-text-16 | Analysis charts: give one or two key takeaways if there are that few; otherwise describe the structure, point to the data and avoid a biased summary. | adopt | | chart, dashboard |
| content-design-alt-text-17 | Prefer interactive charts for complex analysis; a tooltip shows detail for a data point. | adopt | Tooltips also reachable by keyboard focus on each point. | chart, tooltip |
| content-design-alt-text-18 | Motion and GIFs whose information isn't elsewhere on screen need alt text summarising the action, like a title; don't narrate every movement. | adopt | | images, motion |
| content-design-alt-text-19 | Long-form video uses video description instead of alt text. | adopt | Ties to accessibility-14 (captions, transcripts). | images, accessibility |
