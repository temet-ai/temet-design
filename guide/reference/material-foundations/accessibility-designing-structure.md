---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: Accessibility designing: Structure
source: https://m3.material.io/foundations/designing/structure
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [accessibility, interaction, layout, app-shell, text-styles, spacing, button]
---

# Accessibility designing: Structure

> Implement intuitive, accessible layouts, considering structure, color, and flow

## Page structure

Third tab of Designing. "On this page": Hierarchy; Web landmarks and headings; Target sizes. Hierarchy has H3s (Types of feedback, Navigation, Levels of importance, Visual hierarchy) with bulleted lists and one diagram (2 x 2 card grid with reading order). Web landmarks and headings has a page-region diagram, a numbered list of the eight ARIA landmarks, a labelling diagram (two navigation regions labelled "primary" and "pagination"), heading rules as bullets and a heading diagram. Target sizes has three spec drawings with dp values in captions. No do / don't pairs, tables or widgets.

## Rules, guidance and values

### Hierarchy

- Easy navigation tells people where they are and what matters. Use several cues together (colour, shape, text, motion) to mark importance.
- **Types of feedback**: visual feedback (labels, colours, icons) and touch feedback show what is available.
- **Navigation**: clear task flows with minimal steps, easy-to-find controls, clear labels. Focus control (keyboard and reading focus) can be built for frequent tasks. Every button, image and line of text adds complexity; simplify with: clearly visible elements; sufficient contrast and size; a clear hierarchy of importance; key information discernible at a glance.
- **Levels of importance**: place important actions at the top or bottom of the screen (reachable with shortcuts); place related items of similar hierarchy next to each other.
- **Visual hierarchy**: designers and developers collaborate so HTML is written in the intended reading order. CSS sets appearance, but screen readers follow the top-down source order, which is the map they read. Figure: 2 x 2 cards read top left, top right, bottom left, bottom right.

### Web landmarks and headings

- Define content and layout to aid navigation and comprehension. AT navigates mainly by headings and landmarks and turns a design into a linear, predetermined order, so decide structure in advance.
- Web only: landmarks and headings let AT users orient and jump across large sections. Classify and label page sections so visual structure is in code. Figure: a website mapped to its landmarks and headings.
- **1. Define landmarks**: large blocks giving the high-level structure, as ARIA roles. Eight roles:
  1. Navigation: lists of navigation links; may be several, then differentiate by label.
  2. Search: a search field.
  3. Main: the main content; only one.
  4. Banner: usually the header, repeated across pages, often with navigation and toolbars; only one.
  5. Complementary: a sidebar or aside that stands alone without main.
  6. Contentinfo: usually the footer (copyright and site info); only one.
  7. Region: important content blocks, may nest in main; must be labelled with a name giving its purpose.
  8. Form: takes and stores user info.
- **Add accessibility labels**: clear, specific labels on any landmark role that appears more than once (usually regions and navigation). Label all regions, and any landmark where a label adds meaning (for example the purpose of a sidebar). Don't repeat the role in the label. Figure: two navigation landmarks labelled "primary" and "pagination", each unique.
- **2. Define headings**: AT users navigate by headings.
  - Identify headings by content hierarchy, not visual styling.
  - Don't skip a level (no H2 to H4 without H3).
  - Map content to H1 to H6 in sequential order.
  - One H1 for the page title is recommended.
- **Consider hierarchy in addition to style**: headings must be meaningful titles; if not, change the UI title for everyone or add a label for AT. Heading levels follow the information architecture; the visual style need not match the level's prominence.

### Target sizes

- Target guidelines help people who cannot see the screen or struggle with small targets.
- **Touch and pointer target sizes**: a target is the area that responds to input and extends beyond the visual bounds; a 24 x 24 dp icon sits in a 48 x 48 dp target. On most platforms targets at least 48 x 48 dp, about 9 mm physically; recommended touchscreen targets 7 to 10 mm; larger may suit more people. Note: iOS recommends 44 x 44. Figure: four 24 dp icons and one 40 dp star icon, all with 48 dp targets.
- **Pointer targets**: for mouse or stylus, minimum 44 x 44 dp. Figure: four icon buttons in a bottom app bar, 44 dp.
- **Target spacing**: targets separated by 8 dp or more balance density and usability. Figure: icons with 48 dp targets and 8 dp padding between.

## Where Apple's guidance differs

- Target size: Material says 48 x 48 dp touch and 44 x 44 dp pointer. Apple's macOS guidance is a 28 x 28 pt default and 20 x 20 pt minimum (apple-foundations/accessibility.md#accessibility-17). Follow Apple: the system's 28 px minimum.
- Target spacing: Material 8 dp; Apple about 12 pt around bezelled controls and 24 pt around the visible edge of unbezelled ones (apple-foundations/accessibility.md#accessibility-18). Follow Apple.

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| accessibility-designing-structure-01 | Mark importance with several cues together (colour, shape, text, motion), never one. | adopt | Matches colour never alone and status icon plus word plus colour. | accessibility, colour |
| accessibility-designing-structure-02 | Show what is available with visual feedback (labels, colours, icons). | adopt | State looks on the interaction page. | interaction |
| accessibility-designing-structure-03 | Clear task flows with minimal steps, easy-to-find controls and clear labels. | adopt | | layout, writing |
| accessibility-designing-structure-04 | Provide focus control for frequent tasks. | adopt | Initial focus and shortcuts defined per template (see accessibility-designing-flow). | accessibility |
| accessibility-designing-structure-05 | Simplify: clearly visible elements, enough contrast and size, a clear hierarchy, key information visible at a glance. | adopt | | layout, accessibility |
| accessibility-designing-structure-06 | Place important actions at the top or bottom of the screen, reachable by shortcut. | adapt | Desktop: page actions in the page header (top right) or the form footer; each has a shortcut or is first in focus order. | page-header, form |
| accessibility-designing-structure-07 | Place related items of similar hierarchy next to each other. | adopt | | layout |
| accessibility-designing-structure-08 | Source order matches visual reading order; CSS never reorders meaning. | adopt | No `order` or grid placement that changes reading order from DOM order. | layout, accessibility |
| accessibility-designing-structure-09 | Mark page structure with landmarks so AT can jump between sections. | adopt | App shell uses header (banner), nav, main, aside (complementary), footer (contentinfo), search, form, labelled region. | app-shell, accessibility |
| accessibility-designing-structure-10 | Only one main, one banner and one contentinfo per page. | adopt | | app-shell |
| accessibility-designing-structure-11 | Several navigation landmarks are told apart by label. | adopt | Side nav "Primary", tabs or pager labelled by purpose. | nav-bar, app-shell |
| accessibility-designing-structure-12 | Complementary content stands alone without main. | adopt | Side panels are self-contained. | panel |
| accessibility-designing-structure-13 | Every region is labelled with a name giving its purpose. | adopt | `aria-labelledby` to the region's heading. | accessibility, panel, card |
| accessibility-designing-structure-14 | Label any repeated landmark and any landmark where a label adds meaning. | adopt | | accessibility |
| accessibility-designing-structure-15 | Don't repeat the role in a landmark label ("Primary", not "Primary navigation"). | adopt | | accessibility |
| accessibility-designing-structure-16 | Headings follow content hierarchy, not visual styling. | adopt | Text-style classes are separate from h1 to h6 so a level can wear any style. | text-styles, accessibility |
| accessibility-designing-structure-17 | Headings never skip a level. | adopt | Checked in the guide's checks. | accessibility |
| accessibility-designing-structure-18 | Headings run H1 to H6 in sequential order. | adopt | | accessibility |
| accessibility-designing-structure-19 | One H1, the page title. | adopt | Page header holds the H1. | page-header |
| accessibility-designing-structure-20 | Headings are meaningful titles; if not, rename the UI title or add an AT label. | adopt | | writing, accessibility |
| accessibility-designing-structure-21 | A target extends beyond the visible element (24 icon in a larger target). | adopt | Icon buttons pad the glyph out to the target size. | interaction, icons |
| accessibility-designing-structure-22 | Touch targets at least 48 x 48 dp (about 9 mm; 7 to 10 mm recommended). | leave | outside the desktop-only scope: touch targets; pointer targets in -23. | - |
| accessibility-designing-structure-23 | Pointer targets at least 44 x 44 dp. | adapt | Apple differs (apple-foundations/accessibility.md#accessibility-17): follow Apple: 28 x 28 px minimum target, 32 px compact and 40 px comfortable rows. | interaction, button |
| accessibility-designing-structure-24 | Larger targets suit a wider range of people. | adapt | Comfortable density (40 px rows) is the default; compact 32 px is opt-in. | layout, interaction |
| accessibility-designing-structure-25 | Separate targets by 8 dp or more. | adapt | Apple differs (apple-foundations/accessibility.md#accessibility-18): follow Apple: 12 px (`--s3`) between bordered controls, 24 px (`--s6`) around borderless ones' visible edges; never less than 8 px (`--s2`). | spacing, button, layout |
