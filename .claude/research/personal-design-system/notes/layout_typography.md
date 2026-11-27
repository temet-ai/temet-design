# Layout and Typography Rules for a Deliberately Designed UI

## Spacing: base scale, steps, rhythm, avoiding uniform gaps

### Takeaway
Use a 4px-based scale that thins out as values grow (adjacent steps roughly 25%+ apart), about 12-16 steps. Spacing should encode meaning: tighter inside groups, wider between them, and larger again between sections. When every gap is the same, everything gets the same weight.

### Cited Findings
- Refactoring UI-derived scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192, 256, 384, 512, 640, 768. No two adjacent values closer than about 25%. The same scale serves margin, padding, width, height, icon size and border width. — [ui-skills refactoring-ui summary](https://www.ui-skills.com/skills/s0xdk/refactoring-ui) (third-party summary, not the book itself; the official site could not be checked for these values)
- Atlassian uses an 8px base unit with half-steps: space.025=2, .050=4, .075=6, .100=8, .150=12, .200=16, .250=20, .300=24, .400=32, .500=40, .600=48, .800=64, .1000=80px. — [Atlassian spacing](https://atlassian.design/foundations/spacing)
- Atlassian's usage bands: 0-8px for compact UI (icon-to-text gaps, badge, table-cell and input padding), 12-24px for button padding and gaps between card items, 32-80px for layout and page sections. — [Atlassian spacing](https://atlassian.design/foundations/spacing)
- Atlassian: put related elements closer together and unrelated ones further apart; "vary whitespace to rank importance. Uniform spacing gives every element equal weight"; adjust spacing optically where visual weight unbalances the standard values. — [Atlassian spacing](https://atlassian.design/foundations/spacing)
- GitHub Primer base sizes: 2, 4, 6, 8, 12, 16, 20, 24, 28, 32, 36, 40, 44, 48, 64, 80, 96, 112, 128px. Stack gap/padding density tokens: condensed 8px, normal 16px, spacious 24px. — [Primer size primitives](https://primer.style/foundations/primitives/size)
- IBM Carbon uses an 8px mini unit with a fixed sizing scale of 8, 16, 24, 32, 48, 64, 80px. — [Carbon 2x Grid](https://carbondesignsystem.com/elements/2x-grid/overview/)
- Every Layout builds space from a modular scale: `--s0: 1rem` and `--s1 = s0 × ratio` (1.5 in its example), from --s-5 to --s5. Components accept only scale steps, for example padding defaults to var(--s1). — [Every Layout: Modular scale](https://every-layout.dev/rudiments/modular-scale/)

### Inferences
- Recommended token set: space-0..space-12 = 0, 2, 4, 8, 12, 16, 24, 32, 48, 64, 96, 128px. A reviewer can check rules such as: no off-scale values; the gap inside a group is smaller than the group's padding, which is smaller than the gap between groups (internal < external); a page uses at least three distinct gap sizes.
- Every major system has converged on 4/8px bases, so the base unit itself is not a differentiator. What looks designed is unequal gaps used to show grouping.

### Gaps
- Could not verify the spacing scale against the Refactoring UI book directly.

## Grids, containers, measure, breakpoints

### Takeaway
Cap reading text at 45-75 characters (60-66ch is a good target). Let layouts respond to their container (intrinsic layout, container queries) rather than to many viewport breakpoints. Use a 4/8/16-column grid only for app shells.

### Cited Findings
- Line length 45-90 characters on average, including spaces. — [Butterick, Practical Typography key rules](https://practicaltypography.com/summary-of-key-rules.html)
- Every Layout axiom: "the measure should never exceed 60ch". Set `--measure: 60ch` with `max-inline-size: var(--measure)` on `*`, then reset html, body, div, header, nav, main and footer to none. Layouts switch at container widths tied to the measure (the Switcher threshold defaults to var(--measure)), not at viewport breakpoints. — [Every Layout axioms](https://every-layout.dev/rudiments/axioms/)
- Refactoring UI summary: 45-75 characters is about max-width 20em-35em. Constrain paragraphs even inside wider containers. Sidebars get fixed widths and the main area flexes. Elements get a max-width and shrink only when the screen is smaller. Start designing at about 400px. — [ui-skills summary](https://www.ui-skills.com/skills/s0xdk/refactoring-ui)
- Carbon 2x Grid breakpoints: sm 320px (4 columns), md 672px (8), lg 1056px (16), xlg 1312px (16), max 1584px (16, 24px outer margin). Padding is 16px, so optional gutters total 32px. — [Carbon 2x Grid](https://carbondesignsystem.com/elements/2x-grid/overview/)
- Container queries: `container-type: inline-size`, then `@container card (width > 400px) {…}`. The cqi unit is 1% of the container's inline size and can be used in clamp(). — [MDN container queries](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_size_and_style_queries)

### Inferences
- Tokens: `--measure: 65ch`, `--measure-narrow: 45ch`, and a content-wide container of about 72-80rem (between Carbon's xlg and max). Keep a small breakpoint set (roughly 40, 64 and 80rem) for the page shell, and use container queries for components.
- Asymmetric or editorial layouts (a narrow text column offset next to a wide media or aside column, content aligned to a left edge rather than a centred stack) follow from fixed-sidebar plus flexing-main. No sourced numeric rule was found for this.

### Gaps
- Material 3 window-size-class page returned 404. Its breakpoints are not cited here.
- Found no authoritative "2026 breakpoint practice" survey.

## Hierarchy and composition

### Takeaway
Create hierarchy with weight and colour before size. Make one thing primary and de-emphasise the rest rather than emphasising everything.

### Cited Findings
- At most three text colours: primary, secondary grey and tertiary lighter grey, all at least 4.5:1 for body text. One solid primary action per page; secondary actions are outlined, tertiary actions look like links. "Emphasize by de-emphasizing competing elements." Use weight and colour for emphasis, not size alone. — [ui-skills refactoring-ui summary](https://www.ui-skills.com/skills/s0xdk/refactoring-ui)
- Contrast thresholds: 4.5:1 for normal text; 3:1 for large text (24px regular or 18.66px bold) and for non-text such as control borders. — [same](https://www.ui-skills.com/skills/s0xdk/refactoring-ui)
- Whitespace ranks importance; consistent spacing groups similar items, for example lists and tables. — [Atlassian](https://atlassian.design/foundations/spacing)

### Inferences
- Rule a reviewer can check: each screen has exactly one element at the top type step and one primary button; the two largest text sizes on a screen differ by at least one scale step.

### Gaps
- Did not fetch Refactoring UI's own focal-point material. The findings above come from a summary.

## Dashboards and dense tools

### Takeaway
Offer density as token modes (condensed, normal, spacious). Set numbers in tabular figures and right-align them.

### Cited Findings
- Primer control heights: 24, 28, 32, 40 and 48px (xsmall to xlarge). Inline padding has condensed, normal and spacious variants (for example medium: 8, 12 and 16px). Control-stack gaps widen for coarse pointers (12-16px) against fine pointers (8px). — [Primer size](https://primer.style/foundations/primitives/size)
- `font-variant-numeric: tabular-nums` gives every figure the same width so columns align (OpenType tnum). The font must contain tabular figures. In a data-heavy dashboard, apply it to every number. For financial tables, `tabular-nums slashed-zero` is suggested over monospace fonts. — [MDN font-variant-numeric](https://developer.mozilla.org/docs/Web/CSS/font-variant-numeric); [dev.to tabular numbers](https://dev.to/alanwest/tabular-numbers-in-css-font-variant-numeric-vs-monospace-hacks-25cn)
- Table cell padding sits in the 0-8px compact band. — [Atlassian](https://atlassian.design/foundations/spacing)

### Inferences
- Table rules: numbers right-aligned (`text-align: end`) in tabular-nums; text left-aligned; headers aligned with their column's data; row height 32px condensed, 40px normal, 48px spacious.

### Gaps
- No Tufte primary source was fetched, so data-ink rules are uncited here.

## Typography: scales, fluid type, line height, tracking, fonts, loading

### Takeaway
Use a modular scale whose ratio interpolates from about 1.2 on mobile to about 1.333 on desktop (Utopia), applied with clamp(). Limit a page to 6-8 sizes and 2-3 weights. Line height runs from 1.5 for body text down to about 1.0-1.1 for display. Avoid default-sounding fonts (Inter, Roboto, Open Sans, Arial, increasingly Geist, Plus Jakarta Sans and Space Grotesk) as the only typeface.

### Cited Findings
- Utopia's fluid scale has a small anchor at 320px with ratio 1.2 and a large anchor at 1500px with ratio 1.333, interpolating between them. — [Utopia: designing with fluid type scales](https://utopia.fyi/blog/designing-with-fluid-type-scales/)
- Every Layout uses one modular ratio (1.5, or the golden ratio) applied strictly: "strict adherence to whichever ratio you choose". — [Every Layout](https://every-layout.dev/rudiments/modular-scale/)
- Refactoring UI hand-tuned type scale: 12, 14, 16, 18, 20, 24, 30, 36, 48, 60, 72px, in px or rem, never em. Weights 400-500 for body, 600-700 for emphasis, nothing under 400 in UI. Line height 1.5-2 for small text or wide columns, 1 is fine for large headlines; it falls as size grows and rises as the line gets longer. — [ui-skills summary](https://www.ui-skills.com/skills/s0xdk/refactoring-ui)
- Butterick: web body text 15-25px; line spacing 120-145% of the point size; all caps and small caps tracked 5-12% wider; all caps only for under one line; first-line indents 1-4× the point size, or 4-10pt between paragraphs, not both. — [Practical Typography](https://practicaltypography.com/summary-of-key-rules.html)
- Overused AI-default fonts: practitioner sources name Inter as the most common font in AI-generated UIs because templates and tools default to it. Anti-pattern lists add Roboto, Arial, Open Sans and system defaults; others add Plus Jakarta Sans and Geist and warn that Space Grotesk is becoming the new default. Some note that serifs are starting to read as AI-associated too. These are opinion sources, not research. — [Impeccable anti-patterns](https://www.mintlify.com/pbakaus/impeccable/concepts/anti-patterns); [Geometric Sans Monoculture](https://aismells.pages.dev/geometric-sans-monoculture.html); [noqta 2026](https://noqta.tn/en/blog/ai-design-slop-overused-ui-patterns-fix-2026); [Creative Boom](https://www.creativeboom.com/insight/typography-might-be-the-last-thing-ai-cant-fake/); [UGA: AI has come for serif fonts](https://agtechdata.uga.edu/ai-has-come-for-serif-fonts/)
- Common fix: keep a neutral body face but pair it with a distinctive display face; don't use decorative faces at body sizes. — [search synthesis of the sources above](https://world.hey.com/kostac/spot-the-slop-a-ui-designer-s-guide-to-fixing-ai-defaults-4c448c9c)
- Font loading: serve WOFF2 only (about 30% smaller than WOFF); subset with unicode-range (check the licence allows it); preload only critical fonts referenced from external CSS; use `font-display: optional` for body text (about 100ms delay, no layout shift) and `swap` for branding; use `size-adjust` on fallbacks to cut CLS; use SVG rather than icon fonts. — [web.dev font best practices](https://web.dev/articles/font-best-practices)

### Inferences
- Tokens: text-xs 12, sm 14, base 16-18, md 20, lg 24, xl 30, 2xl 36-40, display 48-72 (fluid via clamp between 320 and 1440-1500px). Line heights: 1.5 body, 1.3 for 20-24px, 1.15 for 30-40px, 1.0-1.05 for display. Tracking: -0.01 to -0.02em for display sizes (common practice, unsourced here) and +0.05 to +0.12em for caps (Butterick).
- Distinctive free sources to consider: Fontshare and Google Fonts. Specific recommendations were not researched in depth here (see Gaps).

### Gaps
- No sourced list of distinctive replacement fonts, and no Fontshare or open-foundry survey, due to the tool budget.
- Negative heading tracking values are not sourced.
- Vercel Geist typography tokens were not fetched.

## Expressing layout and type as tokens and checkable rules

### Takeaway
Every system studied exposes numbered or t-shirt tokens and forbids off-scale values. Rules become checkable when they are stated as limits (counts, ratios, maxima).

### Cited Findings
- Every Layout enforces the scale by accepting only scale steps as props (`var(--${padding})`). — [Every Layout](https://every-layout.dev/rudiments/modular-scale/)
- Atlassian names tokens space.NNN, where 100 = 8px; Primer uses --base-size-N plus semantic stack and control tokens with density suffixes. — [Atlassian](https://atlassian.design/foundations/spacing); [Primer](https://primer.style/foundations/primitives/size)

### Inferences
- Checkable rule list:
  - every length is a token;
  - paragraphs are no wider than var(--measure);
  - a page uses 8 or fewer font sizes and 3 or fewer weights;
  - no text weight below 400;
  - body line height is 1.4-1.6 and display line height is 1.2 or less;
  - caps labels are tracked at least +0.05em;
  - every numeric column uses tabular-nums and is right-aligned;
  - there is one primary action per view;
  - the gap inside a group is smaller than the gap between groups;
  - Inter or Roboto is not the only typeface.

### Gaps
- No published linter for these layout rules was found.
