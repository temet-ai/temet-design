---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Material 3 Foundations and Styles, reading notes index
source: https://m3.material.io/foundations, https://m3.material.io/styles
read: in full
---

# Material 3 Foundations and Styles: index of pages read

One note per page, each read in full. Every note ends with a "For this system" table: ID | Practice | Verdict |
How, or why left | Guide page. IDs are `<slug>-NN`, so a trace cites one practice as
`material-foundations/<slug>.md#<slug>-NN`. Verdicts are adopt, adapt or leave. Every leave reason starts with one
of the prefixes R1 uses for the Apple notes (`outside the desktop-only scope:`, `dark theme only:`, or one of
Dawid's rules: `Dawid's rule: cut corners`, `Dawid's rule: no pills or fully rounded shapes`,
`Dawid's rule: no coloured left border as a highlight`, `Dawid's rule: no chevrons for expand and collapse`,
`Dawid's rule: no cyan`, `Dawid's rule: status always icon plus word plus colour`,
`Dawid's rule: no tracked all-caps labels`). Where Apple's guidance on the same point differs, the note says so
in its "Where Apple's guidance differs" section and recommends Apple's, citing the Apple note's ID.

## How the pages were read

- The site is drawn by script, so each page was read as text through `https://r.jina.ai/<page url>`.
- The crawl started at the two hub pages, https://m3.material.io/foundations and https://m3.material.io/styles,
  and followed every link under `/foundations/` and `/styles/`, including every tab of every page.
  It fetched 124 URLs.
- The site's sitemap (https://m3.material.io/sitemap.xml) lists 110 URLs under `/foundations/` and `/styles/`, 96 of them
  outside the watch and XR pages. Every one of those 96 has a note below; `check_notes.py --live` checks this
  against the sitemap as it stands when the check runs.
- 28 of those URLs are a topic's parent address, which serves the same text as its first tab (for example
  `/styles/elevation` serves `/styles/elevation/overview`). Each is listed under "Also served at" beside the tab
  it serves and has no note of its own. That leaves 96 distinct pages, each with a note.

## Pages left out, by the task's brief

- https://m3.material.io/foundations/watches (watch pages are skipped)
- https://m3.material.io/foundations/xr/design and https://m3.material.io/foundations/xr/components (XR pages
  are skipped)

## Pages that could not be read

None. Every page in the table below was read in full.

- Three pages came back empty on the first fetch, because the site had not finished drawing:
  `/foundations/interaction/inputs`, `/foundations/layout/bidirectionality-rtl` and
  `/styles/motion/overview/how-it-works`. A second fetch, with a 60-second wait for the page's headings and the
  cache bypassed, returned each in full.
- Token tables: eight pages draw a token table with a script widget that the text capture does not render. Only
  the widget's word "Close" comes through. The pages are baseline colour scheme (its colour token table),
  typography type scale and tokens (baseline and emphasized tables), elevation tokens, shape corner radius
  scale, spacing tokens, state layers (whose opacities the page also gives in its text), motion easing and
  duration tokens, and motion specs (spring tokens). Their values were taken from Google's published token files, which
  hold the same tokens:
  https://github.com/material-components/material-web/tree/main/tokens/versions/latest/sass (`_md-sys-typescale`,
  `_md-sys-typescale-emphasized`, `_md-sys-elevation`, `_md-sys-shape`, `_md-sys-state`,
  `_md-sys-state-focus-indicator`, `_md-sys-motion`, `_md-sys-color`, `_md-ref-typeface`). Each note on these
  pages says which values came from there.

## Pages read

### Foundations hub

| Page | URL | Note | Also served at |
|---|---|---|---|
| Foundations | https://m3.material.io/foundations | [foundations-hub.md](foundations-hub.md) | — |

### Accessibility

| Page | URL | Note | Also served at |
|---|---|---|---|
| Designing / color contrast | https://m3.material.io/foundations/designing/color-contrast | [accessibility-designing-color-contrast.md](accessibility-designing-color-contrast.md) | — |
| Designing / elements | https://m3.material.io/foundations/designing/elements | [accessibility-designing-elements.md](accessibility-designing-elements.md) | — |
| Designing / flow | https://m3.material.io/foundations/designing/flow | [accessibility-designing-flow.md](accessibility-designing-flow.md) | — |
| Designing / overview | https://m3.material.io/foundations/designing/overview | [accessibility-designing-overview.md](accessibility-designing-overview.md) | https://m3.material.io/foundations/designing |
| Designing / structure | https://m3.material.io/foundations/designing/structure | [accessibility-designing-structure.md](accessibility-designing-structure.md) | — |
| Overview / assistive technology | https://m3.material.io/foundations/overview/assistive-technology | [accessibility-overview-assistive-technology.md](accessibility-overview-assistive-technology.md) | — |
| Overview / principles | https://m3.material.io/foundations/overview/principles | [accessibility-overview-principles.md](accessibility-overview-principles.md) | https://m3.material.io/foundations/overview |
| Writing / best practices | https://m3.material.io/foundations/writing/best-practices | [accessibility-writing-best-practices.md](accessibility-writing-best-practices.md) | https://m3.material.io/foundations/writing |
| Writing / text resizing | https://m3.material.io/foundations/writing/text-resizing | [accessibility-writing-text-resizing.md](accessibility-writing-text-resizing.md) | — |
| Writing / text truncation | https://m3.material.io/foundations/writing/text-truncation | [accessibility-writing-text-truncation.md](accessibility-writing-text-truncation.md) | — |

### Building for all

| Page | URL | Note | Also served at |
|---|---|---|---|
| Building for all / co design | https://m3.material.io/foundations/building-for-all/co-design | [building-for-all-co-design.md](building-for-all-co-design.md) | — |
| Building for all / user needs | https://m3.material.io/foundations/building-for-all/user-needs | [building-for-all-user-needs.md](building-for-all-user-needs.md) | https://m3.material.io/foundations/building-for-all |

### Content design

| Page | URL | Note | Also served at |
|---|---|---|---|
| Content design / alt text | https://m3.material.io/foundations/content-design/alt-text | [content-design-alt-text.md](content-design-alt-text.md) | — |
| Content design / global writing / overview | https://m3.material.io/foundations/content-design/global-writing/overview | [content-design-global-writing-overview.md](content-design-global-writing-overview.md) | https://m3.material.io/foundations/content-design/global-writing |
| Content design / global writing / word choice | https://m3.material.io/foundations/content-design/global-writing/word-choice | [content-design-global-writing-word-choice.md](content-design-global-writing-word-choice.md) | — |
| Content design / notifications | https://m3.material.io/foundations/content-design/notifications | [content-design-notifications.md](content-design-notifications.md) | — |
| Content design / overview | https://m3.material.io/foundations/content-design/overview | [content-design-overview.md](content-design-overview.md) | — |
| Content design / style guide / grammar and punctuation | https://m3.material.io/foundations/content-design/style-guide/grammar-and-punctuation | [content-design-style-guide-grammar-and-punctuation.md](content-design-style-guide-grammar-and-punctuation.md) | — |
| Content design / style guide / ux writing best practices | https://m3.material.io/foundations/content-design/style-guide/ux-writing-best-practices | [content-design-style-guide-ux-writing-best-practices.md](content-design-style-guide-ux-writing-best-practices.md) | https://m3.material.io/foundations/content-design/style-guide |
| Content design / style guide / word choice | https://m3.material.io/foundations/content-design/style-guide/word-choice | [content-design-style-guide-word-choice.md](content-design-style-guide-word-choice.md) | — |

### Customization

| Page | URL | Note | Also served at |
|---|---|---|---|
| Customization | https://m3.material.io/foundations/customization | [customization.md](customization.md) | — |

### Desktop

| Page | URL | Note | Also served at |
|---|---|---|---|
| Desktop / components | https://m3.material.io/foundations/desktop/components | [desktop-components.md](desktop-components.md) | — |
| Desktop / interaction | https://m3.material.io/foundations/desktop/interaction | [desktop-interaction.md](desktop-interaction.md) | — |
| Desktop / layout | https://m3.material.io/foundations/desktop/layout | [desktop-layout.md](desktop-layout.md) | — |
| Desktop / overview | https://m3.material.io/foundations/desktop/overview | [desktop-overview.md](desktop-overview.md) | https://m3.material.io/foundations/desktop |

### Design tokens

| Page | URL | Note | Also served at |
|---|---|---|---|
| Design tokens / how to use tokens | https://m3.material.io/foundations/design-tokens/how-to-use-tokens | [design-tokens-how-to-use-tokens.md](design-tokens-how-to-use-tokens.md) | — |
| Design tokens / overview | https://m3.material.io/foundations/design-tokens/overview | [design-tokens-overview.md](design-tokens-overview.md) | https://m3.material.io/foundations/design-tokens |

### Interaction

| Page | URL | Note | Also served at |
|---|---|---|---|
| Interaction / gestures | https://m3.material.io/foundations/interaction/gestures | [interaction-gestures.md](interaction-gestures.md) | — |
| Interaction / inputs | https://m3.material.io/foundations/interaction/inputs | [interaction-inputs.md](interaction-inputs.md) | — |
| Interaction / selection | https://m3.material.io/foundations/interaction/selection | [interaction-selection.md](interaction-selection.md) | — |
| Interaction / states / applying states | https://m3.material.io/foundations/interaction/states/applying-states | [interaction-states-applying-states.md](interaction-states-applying-states.md) | — |
| Interaction / states / overview | https://m3.material.io/foundations/interaction/states/overview | [interaction-states-overview.md](interaction-states-overview.md) | https://m3.material.io/foundations/interaction/states |
| Interaction / states / state layers | https://m3.material.io/foundations/interaction/states/state-layers | [interaction-states-state-layers.md](interaction-states-state-layers.md) | — |

### Layout

| Page | URL | Note | Also served at |
|---|---|---|---|
| Layout / bidirectionality rtl | https://m3.material.io/foundations/layout/bidirectionality-rtl | [layout-bidirectionality-rtl.md](layout-bidirectionality-rtl.md) | — |
| Layout / breakpoints / compact | https://m3.material.io/foundations/layout/breakpoints/compact | [layout-breakpoints-compact.md](layout-breakpoints-compact.md) | — |
| Layout / breakpoints / expanded | https://m3.material.io/foundations/layout/breakpoints/expanded | [layout-breakpoints-expanded.md](layout-breakpoints-expanded.md) | — |
| Layout / breakpoints / large extra large | https://m3.material.io/foundations/layout/breakpoints/large-extra-large | [layout-breakpoints-large-extra-large.md](layout-breakpoints-large-extra-large.md) | — |
| Layout / breakpoints / medium | https://m3.material.io/foundations/layout/breakpoints/medium | [layout-breakpoints-medium.md](layout-breakpoints-medium.md) | — |
| Layout / breakpoints / overview | https://m3.material.io/foundations/layout/breakpoints/overview | [layout-breakpoints-overview.md](layout-breakpoints-overview.md) | https://m3.material.io/foundations/layout/breakpoints |
| Layout / canonical examples / feed | https://m3.material.io/foundations/layout/canonical-examples/feed | [layout-canonical-examples-feed.md](layout-canonical-examples-feed.md) | — |
| Layout / canonical examples / list detail | https://m3.material.io/foundations/layout/canonical-examples/list-detail | [layout-canonical-examples-list-detail.md](layout-canonical-examples-list-detail.md) | — |
| Layout / canonical examples / overview | https://m3.material.io/foundations/layout/canonical-examples/overview | [layout-canonical-examples-overview.md](layout-canonical-examples-overview.md) | https://m3.material.io/foundations/layout/canonical-examples |
| Layout / canonical examples / supporting pane | https://m3.material.io/foundations/layout/canonical-examples/supporting-pane | [layout-canonical-examples-supporting-pane.md](layout-canonical-examples-supporting-pane.md) | — |
| Layout / grids spacing / density | https://m3.material.io/foundations/layout/grids-spacing/density | [layout-grids-spacing-density.md](layout-grids-spacing-density.md) | — |
| Layout / grids spacing / grids | https://m3.material.io/foundations/layout/grids-spacing/grids | [layout-grids-spacing-grids.md](layout-grids-spacing-grids.md) | — |
| Layout / grids spacing / overview | https://m3.material.io/foundations/layout/grids-spacing/overview | [layout-grids-spacing-overview.md](layout-grids-spacing-overview.md) | https://m3.material.io/foundations/layout/grids-spacing |
| Layout / grids spacing / spacing | https://m3.material.io/foundations/layout/grids-spacing/spacing | [layout-grids-spacing-spacing.md](layout-grids-spacing-spacing.md) | — |
| Layout / layout overview / adaptive design | https://m3.material.io/foundations/layout/layout-overview/adaptive-design | [layout-layout-overview-adaptive-design.md](layout-layout-overview-adaptive-design.md) | — |
| Layout / layout overview / overview | https://m3.material.io/foundations/layout/layout-overview/overview | [layout-layout-overview-overview.md](layout-layout-overview-overview.md) | https://m3.material.io/foundations/layout/layout-overview, https://m3.material.io/foundations/layout/understanding-layout/overview |
| Layout / layout overview / parts of layout | https://m3.material.io/foundations/layout/layout-overview/parts-of-layout | [layout-layout-overview-parts-of-layout.md](layout-layout-overview-parts-of-layout.md) | — |
| Layout / scaffold / bars | https://m3.material.io/foundations/layout/scaffold/bars | [layout-scaffold-bars.md](layout-scaffold-bars.md) | — |
| Layout / scaffold / overview | https://m3.material.io/foundations/layout/scaffold/overview | [layout-scaffold-overview.md](layout-scaffold-overview.md) | https://m3.material.io/foundations/layout/scaffold |
| Layout / scaffold / panes | https://m3.material.io/foundations/layout/scaffold/panes | [layout-scaffold-panes.md](layout-scaffold-panes.md) | — |
| Layout / scaffold / rails | https://m3.material.io/foundations/layout/scaffold/rails | [layout-scaffold-rails.md](layout-scaffold-rails.md) | — |

### Usability

| Page | URL | Note | Also served at |
|---|---|---|---|
| Usability / applying M3 Expressive | https://m3.material.io/foundations/usability/applying-m-3-expressive | [usability-applying-m-3-expressive.md](usability-applying-m-3-expressive.md) | https://m3.material.io/foundations/usability/applying-m3-expressive |
| Usability / overview | https://m3.material.io/foundations/usability/overview | [usability-overview.md](usability-overview.md) | https://m3.material.io/foundations/usability |

### Glossary

| Page | URL | Note | Also served at |
|---|---|---|---|
| Glossary | https://m3.material.io/foundations/glossary | [glossary.md](glossary.md) | — |

### Styles hub

| Page | URL | Note | Also served at |
|---|---|---|---|
| Styles | https://m3.material.io/styles | [styles-hub.md](styles-hub.md) | — |

### Color

| Page | URL | Note | Also served at |
|---|---|---|---|
| Color / advanced / adjust existing colors | https://m3.material.io/styles/color/advanced/adjust-existing-colors | [color-advanced-adjust-existing-colors.md](color-advanced-adjust-existing-colors.md) | — |
| Color / advanced / apply colors | https://m3.material.io/styles/color/advanced/apply-colors | [color-advanced-apply-colors.md](color-advanced-apply-colors.md) | — |
| Color / advanced / define new colors | https://m3.material.io/styles/color/advanced/define-new-colors | [color-advanced-define-new-colors.md](color-advanced-define-new-colors.md) | — |
| Color / advanced / overview | https://m3.material.io/styles/color/advanced/overview | [color-advanced-overview.md](color-advanced-overview.md) | https://m3.material.io/styles/color/advanced |
| Color / choosing a scheme | https://m3.material.io/styles/color/choosing-a-scheme | [color-choosing-a-scheme.md](color-choosing-a-scheme.md) | — |
| Color / dynamic / choosing a source | https://m3.material.io/styles/color/dynamic/choosing-a-source | [color-dynamic-choosing-a-source.md](color-dynamic-choosing-a-source.md) | https://m3.material.io/styles/color/dynamic |
| Color / dynamic / content based source | https://m3.material.io/styles/color/dynamic/content-based-source | [color-dynamic-content-based-source.md](color-dynamic-content-based-source.md) | — |
| Color / dynamic / user generated source | https://m3.material.io/styles/color/dynamic/user-generated-source | [color-dynamic-user-generated-source.md](color-dynamic-user-generated-source.md) | — |
| Color / resources | https://m3.material.io/styles/color/resources | [color-resources.md](color-resources.md) | — |
| Color / roles | https://m3.material.io/styles/color/roles | [color-roles.md](color-roles.md) | — |
| Color / static / baseline | https://m3.material.io/styles/color/static/baseline | [color-static-baseline.md](color-static-baseline.md) | https://m3.material.io/styles/color/static |
| Color / static / custom brand | https://m3.material.io/styles/color/static/custom-brand | [color-static-custom-brand.md](color-static-custom-brand.md) | — |
| Color / system / how the system works | https://m3.material.io/styles/color/system/how-the-system-works | [color-system-how-the-system-works.md](color-system-how-the-system-works.md) | — |
| Color / system / overview | https://m3.material.io/styles/color/system/overview | [color-system-overview.md](color-system-overview.md) | https://m3.material.io/styles/color/system |

### Elevation

| Page | URL | Note | Also served at |
|---|---|---|---|
| Elevation / applying elevation | https://m3.material.io/styles/elevation/applying-elevation | [elevation-applying-elevation.md](elevation-applying-elevation.md) | — |
| Elevation / overview | https://m3.material.io/styles/elevation/overview | [elevation-overview.md](elevation-overview.md) | https://m3.material.io/styles/elevation |
| Elevation / tokens | https://m3.material.io/styles/elevation/tokens | [elevation-tokens.md](elevation-tokens.md) | — |

### Icons

| Page | URL | Note | Also served at |
|---|---|---|---|
| Icons / applying icons | https://m3.material.io/styles/icons/applying-icons | [icons-applying-icons.md](icons-applying-icons.md) | — |
| Icons / designing icons | https://m3.material.io/styles/icons/designing-icons | [icons-designing-icons.md](icons-designing-icons.md) | — |
| Icons / overview | https://m3.material.io/styles/icons/overview | [icons-overview.md](icons-overview.md) | https://m3.material.io/styles/icons |

### Motion

| Page | URL | Note | Also served at |
|---|---|---|---|
| Motion / easing and duration / applying easing and duration | https://m3.material.io/styles/motion/easing-and-duration/applying-easing-and-duration | [motion-easing-and-duration-applying-easing-and-duration.md](motion-easing-and-duration-applying-easing-and-duration.md) | https://m3.material.io/styles/motion/easing-and-duration |
| Motion / easing and duration / tokens specs | https://m3.material.io/styles/motion/easing-and-duration/tokens-specs | [motion-easing-and-duration-tokens-specs.md](motion-easing-and-duration-tokens-specs.md) | — |
| Motion / overview / how it works | https://m3.material.io/styles/motion/overview/how-it-works | [motion-overview-how-it-works.md](motion-overview-how-it-works.md) | https://m3.material.io/styles/motion/overview |
| Motion / overview / specs | https://m3.material.io/styles/motion/overview/specs | [motion-overview-specs.md](motion-overview-specs.md) | — |
| Motion / transitions / applying transitions | https://m3.material.io/styles/motion/transitions/applying-transitions | [motion-transitions-applying-transitions.md](motion-transitions-applying-transitions.md) | — |
| Motion / transitions / transition patterns | https://m3.material.io/styles/motion/transitions/transition-patterns | [motion-transitions-transition-patterns.md](motion-transitions-transition-patterns.md) | https://m3.material.io/styles/motion/transitions |

### Shape

| Page | URL | Note | Also served at |
|---|---|---|---|
| Shape / corner radius scale | https://m3.material.io/styles/shape/corner-radius-scale | [shape-corner-radius-scale.md](shape-corner-radius-scale.md) | — |
| Shape / overview principles | https://m3.material.io/styles/shape/overview-principles | [shape-overview-principles.md](shape-overview-principles.md) | https://m3.material.io/styles/shape |
| Shape / shape morph | https://m3.material.io/styles/shape/shape-morph | [shape-shape-morph.md](shape-shape-morph.md) | — |

### Spacing

| Page | URL | Note | Also served at |
|---|---|---|---|
| Spacing / applying spacing | https://m3.material.io/styles/spacing/applying-spacing | [spacing-applying-spacing.md](spacing-applying-spacing.md) | — |
| Spacing / overview | https://m3.material.io/styles/spacing/overview | [spacing-overview.md](spacing-overview.md) | https://m3.material.io/styles/spacing |
| Spacing / tokens | https://m3.material.io/styles/spacing/tokens | [spacing-tokens.md](spacing-tokens.md) | — |

### Typography

| Page | URL | Note | Also served at |
|---|---|---|---|
| Typography / applying type | https://m3.material.io/styles/typography/applying-type | [typography-applying-type.md](typography-applying-type.md) | — |
| Typography / editorial treatments | https://m3.material.io/styles/typography/editorial-treatments | [typography-editorial-treatments.md](typography-editorial-treatments.md) | — |
| Typography / fonts | https://m3.material.io/styles/typography/fonts | [typography-fonts.md](typography-fonts.md) | — |
| Typography / overview | https://m3.material.io/styles/typography/overview | [typography-overview.md](typography-overview.md) | https://m3.material.io/styles/typography |
| Typography / type scale tokens | https://m3.material.io/styles/typography/type-scale-tokens | [typography-type-scale-tokens.md](typography-type-scale-tokens.md) | — |
