---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Typography: Overview
source: https://m3.material.io/styles/typography/overview
also_served_at: [https://m3.material.io/styles/typography]
section: Styles
read: in full
applies_to_desktop: yes
guide_pages: [typography, text-styles]
---

# Typography: Overview

> Use typography to make content readable and beautiful

## Page structure

Five tabs: Overview (this note), Fonts, Type scale & tokens, Applying type, Editorial treatments. "On this page": Availability & resources; Updates; M3 Expressive update; Previous updates. It opens with three summary bullets and one hero figure (type at different scales). Then a resources table (Type / Link / Status), dated update entries (Aug 2026, May 2025), each a short heading, one or two paragraphs and one captioned figure or video. No do / don't pairs, no token widgets. Ends with previous / next links (Spacing: Overview; Typography: Fonts).

## Rules, guidance and values

### Summary bullets

- The M3 type scale has 30 type styles: 15 baseline and 15 emphasized.
- Use variable fonts for more control over expression in editorial treatments.
- Use Material tokens to define font, line height, size, tracking, weight and more.

### Availability & resources

Table of where the type scale is available: Design Kit (Figma) and Google Fonts, available; implementations in Flutter, Jetpack Compose, Jetpack Compose Expressive, Android Views (MDC-Android) and its Expressive variant, and Web, all available; Web: Expressive is unavailable. Material process resources, recorded only.

### Updates (Aug 2026): language script height support

- The type scale can adapt line height automatically to the language's script height category: small, medium, large, extra large. Components can then adapt their size to these heights. Figure: different line heights produced by different languages in Roboto Flex; caption: line heights for styles like display large adapt to language height. (Details are on the Type scale & tokens tab.)

### M3 Expressive update (May 2025)

- Updated type scale: the 15 baseline styles as before, plus 15 new emphasized styles. Emphasized styles add expression to highlighted moments. Figure: the scale with roles display, headline, title, label, body.
- Roboto Flex can show a range of emotional states on its own but is not yet part of the M3 type scale.
- Emphasized type style tokens: tokens assign an element's type style by a configurable value rather than a set value. Emphasized tokens give clearer hierarchy and let components be prioritised in a layout. Type roles describe size (small, medium, large) so they can adapt to device or context. Figure: markdown referencing `display-large` and `display-large-emphasized`; caption: typography tokens describe a scalable size that adapts to devices or settings, including boldness.
- Google Design article and video on Google Sans Flex (six variable axes). Reference only.

### Previous updates

- Variable fonts: Roboto Flex, Roboto Serif and Roboto Mono have fluid ranges on their axes (an axis is an attribute such as weight or width that can vary: grade, width, weight, slant, optical size) across all optical sizes.
- Style roles: type styles are defined by five roles, display, headline, title, body, label. The names are descriptive so a style is easy to match to its use. Figure: Roboto at each of the five roles.

## Where Apple's guidance differs

Apple's macOS text styles (apple-foundations/typography.md#typography-26) name eleven styles (Large Title to Caption 2) rather than five roles in three sizes, and give each style an emphasized weight (#typography-25) where Material has a parallel emphasized set. The intent is the same: one named scale with a heavier variant per style. Follow Apple's size table for the values (see typography-type-scale-tokens); keep Material's role names only as a cross-reference.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| typography-overview-01 | Keep one type scale of named styles, each with a baseline and an emphasized variant. | adapt | The text-styles page names the system's roles (figure, display, page title, section, subsection, body, reading, label, caption, code); each gets a regular and an emphasized weight token. Apple differs (apple-foundations/typography.md#typography-25): follow Apple: the emphasized weight is set per style (for example body 400 to 600), not one blanket step. | text-styles, typography |
| typography-overview-02 | Define type through tokens for font, line height, size, tracking and weight. | adopt | `--type-*` sizes exist; add line height, weight and letter-spacing tokens per text style in `tokens-components.css`. | typography, text-styles |
| typography-overview-03 | Use variable fonts for finer control of weight and width. | adapt | Archivo is loaded as a variable font with weight and width axes: width 100 for text, 112 for headings. | typography |
| typography-overview-04 | Adapt line height to the language's script height (small, medium, large, extra large). | adapt | Line heights stay unitless or tokenised so a `:lang()` override can raise them for taller scripts; the guide is English-first. | typography, text-styles |
| typography-overview-05 | Emphasized styles mark highlighted moments and give clearer hierarchy in a layout. | adopt | Emphasized weight for selected items, primary actions and unread rows (see typography-type-scale-tokens). | text-styles, interaction |
| typography-overview-06 | Name type styles by role so the style matches its use. | adapt | The system's role names (figure, display, page title, section, subsection, body, reading, label, caption, code) replace display / headline / title / body / label; the mapping is in typography-type-scale-tokens. | text-styles |
