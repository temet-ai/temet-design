# Range and expression in design systems (how to stay consistent without shrinking to two colours)

Researched 26 Nov 2026. Builds on the earlier round (OKLCH, Radix 12-step, semantic naming, WCAG); not repeated here. Atlassian brand, Polaris, Booking, Mailchimp, Duolingo, Stripe, Vercel Geist and SLDS 2 styling hooks were not fetched successfully in this round (see Gaps).

## 1. Colour range: how big are the palettes, and how are they split by job?

### Takeaway
Mature systems ship a large closed palette of primitives (about 25 to 33 hues, 10 to 13 steps each). They then limit which roles may draw on it. Semantic or status roles are fixed to one hue each. "Accent" or decorative roles may use any hue, because those hues carry no meaning. Data visualisation gets its own ordered palette, chosen from the primitives. The closed set is the primitive palette, not two brand colours.

### Cited Findings
- Radix Colors has 25 coloured scales, 6 grey scales (gray, mauve, slate, sage, olive, sand) and black/white for overlays (my count from the page). Each scale has 12 steps, each designed for a use case: backgrounds, interactive components, borders, solid colours, accessible text. Each scale also has a matching alpha variant. — [Radix Colors](https://www.radix-ui.com/colors)
- Tailwind's default palette (current docs) has 26 families × 11 shades (50–950): 17 chromatic hues and 9 neutrals (slate, gray, zinc, neutral, stone, taupe, mauve, mist, olive), 286 colours in total, defined in OKLCH. You can remove unused families (`--color-lime-*: initial`) or replace the whole palette (`--color-*: initial`), so the closed set is whatever you declare. — [Tailwind colors](https://tailwindcss.com/docs/colors)
- Primer separates base tokens from functional tokens. Base tokens are "only to be used as a reference for functional and component/pattern tokens". Neutral steps 0–13 have assigned uses: 0–5 backgrounds, 7–8 borders, 9–10 text and icons. Semantic colours are tied to eight roles: accent, success, attention, danger, open, closed, done, sponsors. — [Primer color](https://primer.style/foundations/color/overview)
- Atlassian applies colour through tokens named `color.[property].[role].[emphasis].[state]`. Roles: neutral, brand, information, success, warning, danger, discovery, accent, inverse, input. The accent colours (gray, red, green, blue, yellow, orange, teal, purple, magenta, lime) "carry no meaning", so one accent "can be swapped for another without changing the experience". They must not be used where a colour has semantic meaning. — [Atlassian color](https://atlassian.design/foundations/color)
- Carbon's data-visualisation palette is "a curated subset of the broader IBM Design Language palette":
  - categorical: 14 colours that must be applied in a fixed order, built for contrast between neighbours
  - sequential: 10 steps per hue (blue, purple, cyan, teal); darkest step means largest value in light themes, lightest step in dark themes
  - diverging: red–cyan for hot vs cold data, purple–teal for neutral data; 16 colours each, the same in both themes
  - alert: 4 status colours

  Gradients are not supported in Carbon Charts. — [Carbon data-viz palettes](https://carbondesignsystem.com/data-visualization/color-palettes/)

### Inferences
- A personal system can use three palette tiers: (a) a full primitive palette (such as Radix's 25 hues or a pruned Tailwind set); (b) fixed semantic roles (surface, text, border, primary, danger/warn/ok/info), each tied to one hue; (c) open "accent/category" roles, where any primitive hue is allowed because the hue means nothing. Teal and magenta then become the brand or primary role, not the whole palette.
- Charts need their own ordered categorical list (Carbon uses 14) plus sequential and diverging ramps. The dashboard and video work need these most.

### Gaps
- Exact counts for the Carbon UI palette, Spectrum and the Atlassian extended palette were not confirmed in this round. The Primer data-viz page was not read.

## 2. Productive vs expressive: where is expression allowed?

### Takeaway
Systems split expression by context, not by allowing or banning it. Dense task UI gets the productive set (smaller fixed type, fast and subtle motion). Pages, heroes and important moments get the expressive set (larger fluid type, more visible motion). Google's research supports expression for finding key actions and for brand feeling. It also warns against breaking familiar patterns.

### Cited Findings
- Carbon productive type is 14px based, uses the `-01` suffix and has fixed headings, for "dense, container-based layouts". Expressive type is 16px based, uses `-02`, and has fluid headings and display styles (`$fluid-display-01` 54px) for "web pages and expressive layouts". Fluid styles "should not be placed inside a container". Product pages may mix the two when text sits outside containers. — [Carbon type sets](https://carbondesignsystem.com/elements/typography/type-sets/)
- Carbon productive motion is "subtle and out of the way", for button states, dropdowns and data tables. Expressive motion is "enthusiastic, vibrant, and highly visible", for "occasional, significant moments" such as opening a page, the primary action and alerts. Easing differs by mode (standard productive `cubic-bezier(0.2,0,0.38,0.9)`, expressive `cubic-bezier(0.4,0.14,0.3,1)`). Both modes share one duration scale, 70ms to 700ms. — [Carbon motion](https://carbondesignsystem.com/elements/motion/overview/)
- Material 3 Expressive (announced May 2025) rests on 46 studies with more than 18,000 participants. Google's own reported results:
  - preferred across all age groups, up to 87% among 18–24-year-olds
  - "subculture perception" +32%, modernity +34%, rebelliousness +30%
  - key elements spotted up to 4× faster in eye-tracking across 10 apps
  - users aged 45+ found elements about as fast as younger users

  The tactics it names are colour, shape, size, motion and containment. — [Google Design: Expressive Material research](https://design.google/library/expressive-material-design-google-research)
- The same Google article sets limits:
  - "No amount of expressive design will beat basic functionality"
  - banking-type products must respect established patterns
  - a playlist redesign that replaced the list with album art lowered usability scores
  - removing text labels from email actions hurt usability
  - "a strong minority" preferred calmer designs

  — [Google Design](https://design.google/library/expressive-material-design-google-research). The numbers are Google's own claims and were not independently verified. The post first leaked early, before I/O 2025 — [Dezeen](https://dezeen.com/2025/05/28/google-ushers-in-age-of-expressive-interfaces-with-material-design-update/)
- Adobe's Spectrum for Express was a theme "specifically designed for the Adobe Express product suite" and its mainstream creative audience. It "became our starting point for Spectrum 2", which rebuilt its colour system around Adobe brand colours and blended sharper Spectrum icons with Express's thicker, rounder ones. The `.spectrum--express` CSS variant is now marked deprecated. — [Adobe blog, Spectrum 2](https://blog.adobe.com/en/publish/2023/12/12/adobe-unveils-spectrum-2-design-system-reimagining-user-experience-over-100-adobe-applications); [Adobe Design](https://adobe.design/ideas/introducing-spectrum-2); [Spectrum CSS](https://docsearch.algolia.com/mcp/docs/repo/adobe/spectrum-css)

### Inferences
- A useful rule: expression goes where it helps people find things or carries meaning (primary action, hero, empty state, alert, video title). It does not go into forms, tables, lists or labels. Carbon's "not inside a container" is a simple test you can enforce.
- Productive and expressive can share one duration scale and one palette and differ only in which tokens are picked. That keeps the system closed.
- The Spectrum case shows that an expressive theme can be absorbed back into the core.

### Gaps
- Material 3 Expressive's token-level changes (the shape library, emphasised type, spring motion) were not fetched in detail.

## 3. Multi-brand and theming architecture

### Takeaway
The standard structure has three tiers: core/primitive, then semantic/alias, then component. Themes sit on top as layers: core, then brand, then optional sub-brand or campaign. Themes may change colour, type, sizing, spacing and radius. Structure, APIs, layout behaviour and JavaScript stay fixed. Spotify goes further with a "family of systems": local systems for different products, all built on a shared foundation.

### Cited Findings
- Brad Frost lists the kinds of theming: brands, sub-brands, white-label, seasons/campaigns, generations of a design language, product families (marketing vs web app), and dark/light. The layering pattern is core + brand theme + optional sub-brand/campaign. The token tiers are: Tier 1 raw values (`color-brand-green`), Tier 2 semantic (`theme-color-primary-background`), Tier 3 component (`button-primary-background`). Shared across themes: core tokens, HTML structure, APIs, layout CSS and JS behaviour. Changed by themes: colour, typography and type scales, sizing, whitespace and radius. Marketing and product also use different components (heroes and quotes vs tables and charts). — [Brad Frost, Many Faces of Themeable Design Systems](https://bradfrost.com/blog/post/the-many-faces-of-themeable-design-systems/)
- Frost's article implies these risks: stacked overrides make it hard to trace which value applies; inverted tokens are missing on dark backgrounds; marketing and product themes drift apart. — [Brad Frost](https://bradfrost.com/blog/post/the-many-faces-of-themeable-design-systems/) (my reading of the article, which has no explicit risk section)
- Linear's theme generator reduced the inputs from 98 variables per theme to 3: base colour, accent colour and contrast. It uses LCH and also generates the main light and dark themes, including elevation surfaces. The contrast input produces high-contrast accessible themes. — [Linear: How we redesigned the Linear UI](https://linear.app/now/how-we-redesigned-the-linear-ui)
- Spotify Encore is a "system of systems". The team had counted 22 separate grassroots systems before it. Local systems (Creator, Ads, Consumer) build on a shared Foundation, and more (such as Kids) can be added. It launched in late 2019, so this material is older. — [Spotify Engineering](https://engineering.atspotify.com/2024/2/applying-the-facade-pattern-on-spotify-for-artists); [Spotify Design](https://spotify.design/article/5-things-i-wish-id-known-before-starting-a-design-system-at-spotify)
- Vodafone UK, following Nathan Curtis's token naming, split its Figma colour collection into one collection per brand and used modes for themes and sub-themes. — [Vodafone UK](https://medium.com/vodafone-uk-design-experience/figma-variables-at-vodafone-uk-how-we-structured-taxonomy-for-a-complex-multi-brand-design-system-693b1b95675f). Clearleft's model keeps a universal token layer that never changes across themes. — [Clearleft](https://clearleft.com/thinking/designing-with-tokens-for-a-flexible-multi-brand-design-system)

### Inferences
- Linear's three inputs are a strong model for one person. Each project or mode declares a few inputs (base, accent, contrast, and perhaps a type pairing and a radius), and a generator derives every token. That makes the system enforceable without making it narrow.

### Gaps
- Nathan Curtis's original posts on themes and tokens returned 403 on Medium. Only second-hand summaries of his work were used. Salesforce SLDS 2 styling hooks: the page did not render, so nothing is cited. Booking and Shopify Polaris were not researched.

## 4. Signature and personality beyond colour

### Takeaway
Character comes from a few fixed signature choices: a type pairing, a shape or icon language, a motion personality, and density. Hue matters less. These can stay constant across modes while colour varies.

### Cited Findings
- Linear: Inter Display for headings "to add expression while keeping them readable", regular Inter for everything else, denser navigation with less visual noise, and a deliberately more neutral, "timeless" look made by limiting how much blue chrome feeds into the colour calculations. — [Linear](https://linear.app/now/how-we-redesigned-the-linear-ui)
- Spectrum 2 carries brand character through icon shape: a blend of sharp and round strokes, plus brand colours. — [Adobe Design](https://adobe.design/ideas/introducing-spectrum-2)
- Material 3 Expressive credits "bold shapes" and containment for its distinct character. — [Google Design](https://design.google/library/expressive-material-design-google-research)
- Carbon's personality lives in its paired type and motion modes, which share one IBM Plex family and one duration scale. — [Carbon type](https://carbondesignsystem.com/elements/typography/type-sets/); [Carbon motion](https://carbondesignsystem.com/elements/motion/overview/)

### Inferences
- A personal signature could be: one type family with a display cut, one radius and stroke language, one motion curve pair, one or two "signature details" (such as a specific rule line or a mono label style), and one brand hue pair. Everything else is drawn from the full palette by role.

### Gaps
- No primary sources were fetched for Stripe, Vercel Geist, GitHub brand, Mailchimp, Duolingo or Teenage Engineering. Claims about them should not be made from these notes.

## 5. What this means for one person's system across very different projects

### Takeaway
I found no authoritative practitioner writing on personal "one design language for all side projects" systems in this round. The pattern in the large systems points to one fixed core plus named modes, each a small set of inputs.

### Cited Findings
- Precedents for named modes: Carbon productive/expressive ([Carbon](https://carbondesignsystem.com/elements/typography/type-sets/)); Frost's "product families (marketing vs web app)" as a theme type ([Brad Frost](https://bradfrost.com/blog/post/the-many-faces-of-themeable-design-systems/)); Encore's local systems on one foundation ([Spotify](https://engineering.atspotify.com/2024/2/applying-the-facade-pattern-on-spotify-for-artists)); Linear's 3-input theme generation ([Linear](https://linear.app/now/how-we-redesigned-the-linear-ui)).

### Inferences
- A possible structure (my synthesis, not taken from any source):
  - **Core, fixed:** the primitive palette (about 25 hues × 12 steps), semantic role names, spacing, duration scale, type family, icon/shape language, and accessibility rules.
  - **Modes, each picking tokens from the core:**
    - Tool: productive type (14px), dense, productive motion, status roles only
    - Site: expressive fluid type, hero moments, expressive motion, accent hues allowed
    - Dashboard: productive UI plus the data-viz categorical, sequential and diverging palettes
    - TUI: a reduced ANSI-16 or 256 mapping of the same roles
    - Video: expressive type and motion, the full accent range
  - **Per-project theme:** a few inputs (base, accent, contrast), as Linear does.
- Enforcement is then "only tokens from the core, chosen by role, and a mode decides which roles are allowed". That is a closed set with a wide range.

### Gaps
- No sourced writing was found on terminal-UI or video modes within design systems, or on indie and personal design systems.
