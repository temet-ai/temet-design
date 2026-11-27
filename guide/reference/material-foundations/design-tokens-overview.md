---
session_id:
  - ad9b40cc-9608-4ce2-82b0-785950250303
title: "Design tokens: Overview"
source: https://m3.material.io/foundations/design-tokens/overview
also_served_at: [https://m3.material.io/foundations/design-tokens]
section: Foundations
read: in full
applies_to_desktop: yes
guide_pages: [overview, colour, typography, spacing, shape, elevation, motion]
---

# Design tokens

> Design tokens are the building blocks of all UI elements. The same tokens are used in designs, tools, and code.

## Page structure

Two tabs: Overview, How to use tokens. "On this page": Resources; What's a design token?; Why are tokens
important?; Deciding if tokens are right for you; Tokens & Material Design; Parts of a token name; Classes of
tokens; Contexts. Opens with five summary bullets and a hero figure (FAB container colour token in a mock,
code and product) with caption. One resources table (Type / Link / Status). Twelve figures, all diagrams of
token → value chains (token to swatch, FAB with system tokens, cascade gif, token connected to tool and code,
token module screenshots, the three name parts, reference → system → component chains, light/dark context),
each with a one-line caption. Numbered lists for name parts and classes; "most helpful if / less helpful if"
bold-headed lists. Shows the site's own token module (interactive widget) as an example. No do / don't pairs.

## Rules, guidance and values

### Summary
Tokens point to style values (colours, fonts, measurements). Use tokens instead of hardcoded values. Each
token is named for how or where it is used (`md.comp.fab.primary.container.color` sets a FAB's container
colour). The name and use stay when the value changes. Three classes: reference, system, component.

### Resources
Design Kit (Figma), Material Theme Builder Figma plugin, Material baseline theme and tokens (DSP); all available.

### What's a design token?
Small reusable design decisions making up a system's visual style; names replace static values. A token is a
code-like name (`md.ref.palette.secondary90`) plus a value (`#E8DEF8`). A value can be a colour, typeface,
measurement or another token. Tokens connect choices: if design and code both use "secondary container
color", they match even when the hex changes. Example: a FAB uses secondary for its container and on-secondary for its icon.

### Why are tokens important?
A single source of truth where choices are recorded and changes tracked. Being reusable and purpose-driven,
tokens carry system-wide theme and context changes (a high-contrast palette, a type scale legible on TV).
Updates propagate consistently; designers and engineers share one language, easing handoff.

### Deciding if tokens are right for you
Most helpful if: you will update the design or build from scratch; the system spans several products or
platforms; you want easy future maintenance; you want Material features like dynamic colour. Less helpful
if: an existing hardcoded app unlikely to change in a year or two; no design system.

### Tokens & Material Design
Tokens let Material styles be downloaded, customised and applied across design and development, documented
in a platform-agnostic shareable format. The site shows tokens in interactive modules giving the baseline
value and the chain role → system token → reference token → value. Component spec tabs list tokens grouped
first by **state** (enabled, disabled, hover...) then by **element** (container, label text). Columns: Name
(the style aspect, e.g. colour or font), Token ID, Description (optional), Context/value. How to use: to
check a filled button's label colour, go to Common buttons > Specs, find the filled-button module, look under
"label text", copy the token into code or compare with Figma.

### Parts of a token name
Parts separated by periods, general to specific: 1) system prefix (`md`); 2) class abbreviation (`ref`,
`sys`, `comp`); 3) descriptive words for the role (e.g. `on-secondary`).

### Classes of tokens
1. Reference: all available options with values; usually static values (hex, font size), can point to other
   reference tokens; don't change with context; give an approved starting set; prefix `ref`.
2. System: the decisions giving the system its character for a theme or context; define a reference token's
   purpose; this is where theming happens (point to different reference tokens for light or dark); should
   point to reference tokens rather than static values whenever possible; prefix `sys`.
3. Component (in development): the elements of a component (containers, label text, icons, states) and their
   size, shape, colour, elevation; should point to system or reference tokens, never hardcoded hex; not every
   choice can be a token, but a choice shared by several components of similar intent should be; prefix `comp`.
Three classes let teams change decisions globally or for one component.

### Contexts
Tokens can point to different values under conditions (contexts), giving contextual values: form factors,
dark theme, dense layouts, right-to-left. A context works like a tag; a value tagged dark theme overrides the
default in that context. Example: one background system token points to different reference tokens in light and dark.

## Where Apple's guidance differs

Apple agrees: don't hard-code colour values (apple-foundations/color.md#color-10) and name colours by purpose,
not appearance (color-11).

## For this system

| ID | Practice | Verdict | How, or why left | Guide page |
|---|---|---|---|---|
| design-tokens-overview-01 | Use tokens instead of hardcoded values everywhere. | adopt | No raw colour, px or duration outside `:root` (BRIEF). | overview |
| design-tokens-overview-02 | Name each token for how or where it is used, not its value. | adopt | `--accent`, `--surface`, `--size-row`; Apple agrees (color-11). | colour |
| design-tokens-overview-03 | A token's name and use stay when its value changes. | adopt | | overview |
| design-tokens-overview-04 | A token is a name plus a value; the value may be a colour, typeface, measurement or another token. | adopt | CSS custom properties; aliases via `var()`. | overview |
| design-tokens-overview-05 | Design and code reference the same token so they always match. | adopt | The guide's specs read values from `tokens-components.css`. | overview |
| design-tokens-overview-06 | Keep one source of truth where style choices are recorded and changes tracked. | adopt | `tokens-components.css` under git. | overview |
| design-tokens-overview-07 | Use tokens to carry system-wide changes (high contrast, a different type scale). | adapt | Light theme only; a `prefers-contrast: more` override of colour tokens is the one context. | colour, accessibility |
| design-tokens-overview-08 | Use tokens when the system spans several products and will be maintained. | adopt | | overview |
| design-tokens-overview-09 | Document tokens in a platform-agnostic, shareable format. | adapt | CSS custom properties are the format; the guide lists them. | overview |
| design-tokens-overview-10 | Show each token's chain (role → system → reference → value) in a token module. | adapt | Spec tables show token name and resolved value; aliases shown where a token points to another. | colour, typography |
| design-tokens-overview-11 | In component specs, group tokens by state, then by element. | adopt | Spec tables on component pages: state rows, element sub-rows. | button, text-field |
| design-tokens-overview-12 | Spec token tables have columns Name, Token ID, Description, Context/value. | adapt | Columns: part, property, token, value (no contexts in a light-only system). | button |
| design-tokens-overview-13 | Token names run from general to specific: system prefix, class, role. | adapt | Single system, so no `md`-style prefix; family prefix then role (`--size-row-compact`, `--d-panel`, `--cut-s`). | overview |
| design-tokens-overview-14 | Three classes: reference, system, component. | adapt | Two in practice: `:root` role tokens (system) and `c-*` class rules (component); raw palette values are not exposed as tokens. | overview |
| design-tokens-overview-15 | Reference tokens hold static values and don't change with context. | adapt | Values are written directly into the role tokens; no separate palette layer. | colour |
| design-tokens-overview-16 | System tokens point to reference tokens, not static values, and are where theming happens. | adapt | One theme, so role tokens hold values directly. | colour |
| design-tokens-overview-17 | Component styles point to system tokens, never hardcoded hex. | adopt | `c-*` rules use `var(--...)` only. | overview |
| design-tokens-overview-18 | A choice shared by several components of similar intent gets a token. | adopt | E.g. `--size-control`, `--fill-pressed`. | overview |
| design-tokens-overview-19 | Tokens take contextual values for density and right-to-left. | adapt | Density: `--size-row` / `--size-row-compact`; RTL via logical CSS properties. | layout |
| design-tokens-overview-20 | Tokens take contextual values for dark theme. | leave | dark theme only: the system is light only. | - |
| design-tokens-overview-21 | Tokens take contextual values per device form factor. | leave | outside the desktop-only scope: one form factor. | - |
