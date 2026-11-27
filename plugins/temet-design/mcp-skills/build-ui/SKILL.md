---
name: build-ui
description: Build or change React UI in an app that uses @temet-ai/design, the temet design system (Blueprint 6 in the temet theme). Use before writing any screen, component, form, table, panel, button or status in such an app, so every part comes from the design system instead of hand-written markup.
---

# Building screens from @temet-ai/design

Every screen in an app on `@temet-ai/design` is built from its parts. The design system's Storybook
documents them through this server's tools: `docs-list`, `docs-show` and `docs-show-story`.

## Before writing markup

1. Call `docs-list` once. It lists every part and docs page with the id the other tools take.
2. Read the Rules docs page with `docs-show` (take its id from `docs-list`; it is listed under
   Docs). Each rule names the part that applies it.
3. If the app is not set up yet, read the "Using the package" docs page: the stylesheet import,
   the `bp6-dark` class and where imports come from.
4. For each part you will use, call `docs-show` with its id. Use only the props it documents and
   the patterns its stories show. A prop that is not documented does not exist.
5. When the first three stories don't cover a case, call `docs-show-story` for the story whose name
   fits.

## While writing

- Import parts from `@temet-ai/design`, and icons from `@blueprintjs/icons`. Never import from
  `@blueprintjs/core` or another Blueprint package directly.
- No raw `button`, `input`, `select`, `textarea` or `table` element. Use `Button`, `InputGroup`,
  `HTMLSelect`, `TextArea` and `HTMLTable` from the package.
- A status is a `StatusTag`. A panel or card sits in a `CutPanel`. Open and close with
  `PlusMinusTree` or `Disclosure`.
- No colour, size or shadow of your own: the theme sets them. Layout spacing between parts is fine.
- Copy a story's composition when it fits the screen (for example CutPanel > Section > SectionCard
  > HTMLTable). Replace the story's sample data and its `fn()` handlers with the app's own.

## When a part is missing

If no part fits, don't write the markup yourself. Say which part is missing and what the screen
needs, and build the rest from parts that exist.

## Before you finish

Run the review-ui skill on what you changed.
